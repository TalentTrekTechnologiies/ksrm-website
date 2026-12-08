import {
  HttpException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { EffectivePermissionsService } from './effective-permissions.service';
import * as bcrypt from 'bcrypt';
import { LoginLock } from './login-lock';
import { passwordMark } from './password-mark';
import { TOKEN_LIFETIME } from './token-lifetime';

// Compared when there is no such account, so the answer takes as long as for a real one.
const NOBODY = bcrypt.hashSync('nobody has this password', 12);

@Injectable()
export class AuthService {
  private readonly lock = new LoginLock();

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private effectivePermissions: EffectivePermissionsService,
  ) {}

  async login(loginDto: LoginDto) {
    if (this.lock.isLocked(loginDto.email)) {
      throw new HttpException(
        'Too many wrong passwords for this e-mail. Try again after 15 minutes.',
        429,
      );
    }
    const admin = await this.prisma.admin.findUnique({
      where: { email: loginDto.email },
    });

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      admin?.password ?? NOBODY,
    );

    if (!admin || !admin.isActive || admin.deletedAt || !isPasswordValid) {
      this.lock.wrong(loginDto.email);
      throw new UnauthorizedException('Invalid email or password');
    }
    this.lock.clear(loginDto.email);

    // Fire-and-forget: a slow/failed lastLoginAt write shouldn't ever block
    // or fail an otherwise-successful login.
    this.prisma.admin
      .update({ where: { id: admin.id }, data: { lastLoginAt: new Date() } })
      .catch(() => undefined);

    // Role-resolved permissions, not the legacy admin.permissions column -
    // see JwtStrategy.validate() for why. The frontend uses this response's
    // `admin.permissions` for sidebar visibility immediately after login,
    // before any subsequent request would otherwise re-resolve it.
    const permissions = Array.from(
      await this.effectivePermissions.getEffectivePermissions(admin),
    );

    const token = this.jwtService.sign(
      {
        sub: admin.id,
        email: admin.email,
        name: admin.name,
        isSuperAdmin: admin.isSuperAdmin,
        permissions,
        department: admin.department,
        pw: passwordMark(admin.password),
      },
      { expiresIn: TOKEN_LIFETIME },
    );

    return {
      accessToken: token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        isSuperAdmin: admin.isSuperAdmin,
        permissions,
        departmentId: admin.departmentId,
        mustChangePassword: admin.mustChangePassword,
      },
    };
  }

  async getProfile(adminId: number) {
    const admin = await this.prisma.admin.findUnique({
      where: { id: adminId },
      select: {
        id: true,
        name: true,
        email: true,
        isSuperAdmin: true,
        department: true,
        departmentId: true,
      },
    });

    if (!admin) {
      throw new UnauthorizedException('Admin not found');
    }

    const permissions = Array.from(
      await this.effectivePermissions.getEffectivePermissions(admin),
    );

    return { ...admin, permissions };
  }
}
