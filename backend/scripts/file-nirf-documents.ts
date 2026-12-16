/**
 * Files the college's earlier NIRF documents under the NIRF page.
 *
 * "NIRF DATA 2019", "NIRF2018" and the like came over from the old site with
 * no page chosen, so they are listed only on the general Downloads page. This
 * files them under "iqac.nirf", headed "Earlier years" in place of the
 * migration's "Legacy uploads (demo1)". A document that already has a page is
 * never touched, and nothing is deleted.
 *
 *   cd backend
 *   npx ts-node scripts/file-nirf-documents.ts --dry-run
 *   npx ts-node scripts/file-nirf-documents.ts
 *   npx ts-node scripts/file-nirf-documents.ts --undo scripts/output/nirf-filed-<time>.json
 */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const envPath = path.resolve(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^"(.*)"$/, '$1');
  }
}

const prisma = new PrismaClient();
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const undoIndex = args.indexOf('--undo');

const SECTION = 'iqac.nirf';
const HEADING = 'Earlier years';

interface Change {
  id: number;
  title: string;
  groupLabel: string | null;
  newGroupLabel: string | null;
}

async function undo(file: string) {
  const changes = JSON.parse(fs.readFileSync(file, 'utf8')) as Change[];
  let n = 0;
  for (const c of changes) {
    // Only what still stands as this script left it.
    const r = await prisma.download.updateMany({
      where: { id: c.id, pageSection: SECTION, groupLabel: c.newGroupLabel },
      data: {
        pageSection: null,
        groupLabel: c.groupLabel,
        version: { increment: 1 },
      },
    });
    n += r.count;
  }
  console.log(`Put back ${n} of ${changes.length}.`);
}

async function apply() {
  const docs = await prisma.download.findMany({
    where: {
      pageSection: null,
      departmentId: null,
      deletedAt: null,
      title: { contains: 'nirf', mode: 'insensitive' },
    },
    select: { id: true, title: true, groupLabel: true },
    orderBy: { title: 'asc' },
  });
  const changes: Change[] = docs.map((d) => ({
    ...d,
    newGroupLabel:
      !d.groupLabel || /legacy uploads/i.test(d.groupLabel)
        ? HEADING
        : d.groupLabel,
  }));
  for (const c of changes)
    console.log(`  #${c.id} ${c.title}  ->  NIRF page, "${c.newGroupLabel}"`);
  console.log(`${changes.length} document(s) to file.`);
  if (dryRun || changes.length === 0) return;

  const outDir = path.join(__dirname, 'output');
  fs.mkdirSync(outDir, { recursive: true });
  const time = new Date().toISOString().replace(/[:.]/g, '-');
  const logFile = path.join(outDir, `nirf-filed-${time}.json`);
  fs.writeFileSync(logFile, JSON.stringify(changes, null, 1));
  let n = 0;
  for (const c of changes) {
    const r = await prisma.download.updateMany({
      where: { id: c.id, pageSection: null },
      data: {
        pageSection: SECTION,
        groupLabel: c.newGroupLabel,
        version: { increment: 1 },
      },
    });
    n += r.count;
  }
  console.log(`Filed ${n}. Record: ${logFile}`);
  console.log(
    `To reverse: npx ts-node scripts/file-nirf-documents.ts --undo "${logFile}"`,
  );
}

(undoIndex >= 0 ? undo(args[undoIndex + 1]) : apply())
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
