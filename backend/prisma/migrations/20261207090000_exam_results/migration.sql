-- CreateEnum
CREATE TYPE "ResultExamStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'WITHDRAWN');

-- CreateEnum
CREATE TYPE "SgpaRounding" AS ENUM ('HALF_UP', 'TRUNCATE');

-- CreateTable
CREATE TABLE "ResultExam" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "programme" TEXT NOT NULL,
    "semester" TEXT NOT NULL,
    "regulation" TEXT NOT NULL,
    "examMonth" TEXT NOT NULL,
    "status" "ResultExamStatus" NOT NULL DEFAULT 'DRAFT',
    "showMarks" BOOLEAN NOT NULL DEFAULT true,
    "sgpaRounding" "SgpaRounding" NOT NULL DEFAULT 'HALF_UP',
    "note" TEXT,
    "fileName" TEXT NOT NULL,
    "fileSha256" TEXT NOT NULL,
    "studentCount" INTEGER NOT NULL,
    "marksCount" INTEGER NOT NULL,
    "warnings" JSONB NOT NULL DEFAULT '[]',
    "uploadedById" INTEGER NOT NULL,
    "uploadedByName" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "publishedById" INTEGER,
    "publishedByName" TEXT,
    "publishedAt" TIMESTAMP(3),
    "withdrawnByName" TEXT,
    "withdrawnAt" TIMESTAMP(3),
    "withdrawnReason" TEXT,
    "version" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ResultExam_pkey" PRIMARY KEY ("id"),
    -- The database itself refuses a result published by the person who uploaded it.
    CONSTRAINT "ResultExam_two_people" CHECK ("publishedById" IS NULL OR "publishedById" <> "uploadedById"),
    CONSTRAINT "ResultExam_published_by_someone" CHECK ("status" <> 'PUBLISHED' OR ("publishedById" IS NOT NULL AND "publishedAt" IS NOT NULL))
);

-- CreateTable
CREATE TABLE "ResultStudent" (
    "id" SERIAL NOT NULL,
    "examId" INTEGER NOT NULL,
    "htNo" TEXT NOT NULL,
    "dobHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "branch" TEXT,
    "withheld" BOOLEAN NOT NULL DEFAULT false,
    "subjects" JSONB NOT NULL,
    "sgpa" DECIMAL(4,2),
    "cgpa" DECIMAL(4,2),
    "backlogs" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ResultStudent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ResultLookupAttempt" (
    "htNo" TEXT NOT NULL,
    "wrong" INTEGER NOT NULL DEFAULT 0,
    "since" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ResultLookupAttempt_pkey" PRIMARY KEY ("htNo")
);

-- CreateIndex
CREATE INDEX "ResultExam_status_publishedAt_idx" ON "ResultExam"("status", "publishedAt");

-- CreateIndex
CREATE UNIQUE INDEX "ResultStudent_examId_htNo_key" ON "ResultStudent"("examId", "htNo");

-- CreateIndex
CREATE INDEX "ResultLookupAttempt_since_idx" ON "ResultLookupAttempt"("since");

-- AddForeignKey
ALTER TABLE "ResultStudent" ADD CONSTRAINT "ResultStudent_examId_fkey" FOREIGN KEY ("examId") REFERENCES "ResultExam"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Permissions and a role of their own: publishing results is not part of any
-- existing role. A Super Admin gives "Exam Results" to at least two people.
INSERT INTO "Permission" ("key", "description") VALUES
    ('exam_results.view', 'View exam results'),
    ('exam_results.upload', 'Upload exam results'),
    ('exam_results.publish', 'Publish exam results')
ON CONFLICT ("key") DO NOTHING;

INSERT INTO "Role" ("name", "description", "isSystemRole", "updatedAt") VALUES
    ('Exam Results', 'Uploads, publishes and withdraws semester results. The person who uploads a result cannot publish it, so give this role to at least two people.', true, CURRENT_TIMESTAMP)
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "RolePermission" ("roleId", "permissionId")
SELECT r."id", p."id" FROM "Role" r, "Permission" p
 WHERE r."name" = 'Exam Results' AND p."key" IN ('exam_results.view', 'exam_results.upload', 'exam_results.publish')
ON CONFLICT DO NOTHING;
