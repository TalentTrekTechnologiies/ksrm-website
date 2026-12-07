// Makes the testers' accounts on the results TEST site and prints them once. Run by up.sh.
import { randomInt } from 'node:crypto';
import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';

if (!/_test(\?|$)/.test(process.env.DATABASE_URL ?? '')) throw new Error('Only against a database whose name ends in _test.');
const db = new PrismaClient();
const LETTERS = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';
const password = () => `Rt7-${Array.from({ length: 12 }, () => LETTERS[randomInt(LETTERS.length)]).join('')}`;
const role = await db.role.findUniqueOrThrow({ where: { name: 'Exam Results' } });

const people = [
  ['uploader1', 'Exam Results role: uploads'],
  ['publisher1', 'Exam Results role: publishes'],
  ['uploader2', 'Exam Results role: uploads'],
  ['publisher2', 'Exam Results role: publishes'],
  ['norole', 'no role: must not see Exam Results'],
];
for (const [name, note] of people) {
  const email = `${name}@example.test`;
  const plain = password();
  const hash = await bcrypt.hash(plain, 12);
  const a = await db.admin.upsert({
    where: { email },
    update: { password: hash },
    create: { email, name: `Test ${name}`, password: hash, permissions: [] },
  });
  if (name !== 'norole') {
    await db.adminRole.upsert({
      where: { adminId_roleId: { adminId: a.id, roleId: role.id } },
      update: {},
      create: { adminId: a.id, roleId: role.id },
    });
  }
  console.log(`${email.padEnd(26)} ${plain.padEnd(18)} ${note}`);
}
await db.$disconnect();
