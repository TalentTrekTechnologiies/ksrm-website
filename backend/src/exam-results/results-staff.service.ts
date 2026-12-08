import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { randomInt } from 'crypto';
import { AuditLogData, AuditLogService } from '../audit-log/audit-log.service';
import { RequestAdmin } from '../homepage/types';
import { PrismaService } from '../prisma/prisma.service';
import { AddStaffDto, ChangePasswordDto } from './dto/results-staff.dto';

const AUDIT_MODULE = 'exam_results_staff';
export const RESULTS_ROLE = 'Exam Results';
export const ADMIN_ROLE = 'Exam Results Admin';

// No letters or digits that look alike: these are read out or copied from paper once.
const LETTERS = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ';
const DIGITS = '23456789';
const pick = (from: string, n: number) =>
  Array.from({ length: n }, () => from[randomInt(from.length)]).join('');
export const temporaryPassword = () =>
  `${pick(LETTERS, 5)}-${pick(DIGITS, 4)}-${pick(LETTERS, 5)}`;

/**
 * Only accounts that exist for results. An account that also does other work on
 * this database, or a super admin, can never be reached from here: otherwise this
 * small permission could take over a bigger account by resetting its password.
 */
const ONLY_RESULTS: Prisma.AdminWhereInput = {
  isSuperAdmin: false,
  deletedAt: null,
  roles: {
    some: {},
    every: { role: { name: { in: [RESULTS_ROLE, ADMIN_ROLE] } } },
  },
};

const SELECT = {
  id: true,
  name: true,
  email: true,
  isActive: true,
  lastLoginAt: true,
  mustChangePassword: true,
  roles: { select: { role: { select: { name: true } } } },
} satisfies Prisma.AdminSelect;

type Row = Prisma.AdminGetPayload<{ select: typeof SELECT }>;

const toStaff = ({ roles, ...a }: Row) => ({
  ...a,
  work: roles.some((r) => r.role.name === ADMIN_ROLE) ? 'ADMIN' : 'RESULTS',
});

@Injectable()
export class ResultsStaffService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLog: AuditLogService,
  ) {}

  async list() {
    const rows = await this.prisma.admin.findMany({
      where: ONLY_RESULTS,
      select: SELECT,
      orderBy: [{ isActive: 'desc' }, { name: 'asc' }],
    });
    return rows.map(toStaff);
  }

  /** The temporary password is in this one answer and nowhere else. */
  async add(dto: AddStaffDto, actor: RequestAdmin, requestId?: string) {
    const password = temporaryPassword();
    const role = await this.prisma.role.findUniqueOrThrow({
      where: { name: dto.work === 'ADMIN' ? ADMIN_ROLE : RESULTS_ROLE },
    });
    const taken = await this.prisma.admin.findFirst({
      where: { email: { equals: dto.email, mode: 'insensitive' } },
      select: { id: true },
    });
    if (taken) throw this.emailTaken();
    let row: Row;
    try {
      row = await this.prisma.admin.create({
        data: {
          name: dto.name,
          email: dto.email,
          password: await bcrypt.hash(password, 12),
          mustChangePassword: true,
          permissions: [],
          roles: { create: { roleId: role.id } },
        },
        select: SELECT,
      });
    } catch (e) {
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === 'P2002'
      )
        throw this.emailTaken();
      throw e;
    }
    await this.log('CREATE', row, actor, requestId, { work: dto.work });
    return { staff: toStaff(row), password };
  }

  async resetPassword(id: number, actor: RequestAdmin, requestId?: string) {
    if (id === actor.id)
      throw new BadRequestException(
        'Use Change password for your own account.',
      );
    await this.find(id);
    const password = temporaryPassword();
    const row = await this.prisma.admin.update({
      where: { id },
      data: {
        password: await bcrypt.hash(password, 12),
        mustChangePassword: true,
        version: { increment: 1 },
      },
      select: SELECT,
    });
    await this.log('RESET_PASSWORD', row, actor, requestId);
    return { staff: toStaff(row), password };
  }

  /** Accounts are never deleted: their names stay on the results they uploaded and published. */
  async setAccess(
    id: number,
    isActive: boolean,
    actor: RequestAdmin,
    requestId?: string,
  ) {
    // Nobody can remove their own access, so one administrator always remains.
    if (id === actor.id)
      throw new BadRequestException('You cannot remove your own access.');
    await this.find(id);
    const row = await this.prisma.admin.update({
      where: { id },
      data: { isActive, version: { increment: 1 } },
      select: SELECT,
    });
    await this.log(isActive ? 'ENABLE' : 'DISABLE', row, actor, requestId);
    return toStaff(row);
  }

  async changeOwnPassword(
    dto: ChangePasswordDto,
    actor: RequestAdmin,
    requestId?: string,
  ) {
    const me = await this.prisma.admin.findUniqueOrThrow({
      where: { id: actor.id },
    });
    // 400, not 401: the person is signed in and stays signed in.
    if (!(await bcrypt.compare(dto.current, me.password))) {
      throw new BadRequestException('The present password is not correct.');
    }
    if (dto.next === dto.current)
      throw new BadRequestException(
        'Choose a password different from the present one.',
      );
    const name = me.email.split('@')[0].toLowerCase();
    if (name.length >= 4 && dto.next.toLowerCase().includes(name)) {
      throw new BadRequestException(
        'Do not use your e-mail name in the password.',
      );
    }
    // Only if it is still the password checked above: a reset in between must win.
    const { count } = await this.prisma.admin.updateMany({
      where: { id: me.id, password: me.password },
      data: {
        password: await bcrypt.hash(dto.next, 12),
        mustChangePassword: false,
        version: { increment: 1 },
      },
    });
    if (!count)
      throw new ConflictException(
        'The password was changed by someone else just now. Sign in again.',
      );
    await this.log('UPDATE', me, actor, requestId, { changed: 'own password' });
    return { changed: true };
  }

  private emailTaken() {
    return new ConflictException(
      'This e-mail already has an account. Reset its password or give its access back.',
    );
  }

  private async find(id: number) {
    const row = await this.prisma.admin.findFirst({
      where: { id, ...ONLY_RESULTS },
      select: { id: true },
    });
    if (!row)
      throw new NotFoundException(
        'This account is not in the results staff list.',
      );
  }

  private log(
    action: AuditLogData['action'],
    target: { id: number; name: string; email: string },
    actor: RequestAdmin,
    requestId?: string,
    more: object = {},
  ) {
    return this.auditLog.log({
      adminId: actor.id,
      adminName: actor.name,
      adminEmail: actor.email,
      action,
      module: AUDIT_MODULE,
      targetId: target.id,
      details: { name: target.name, email: target.email, ...more },
      requestId,
    });
  }
}
