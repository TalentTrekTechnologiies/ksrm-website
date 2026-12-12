-- One role for results (11 December 2026): whoever has it uploads, publishes and manages the
-- accounts of the exam cell. The person who uploaded a result may publish it too, after
-- comparing students with the signed register.
ALTER TABLE "ResultExam" DROP CONSTRAINT "ResultExam_two_people";

INSERT INTO "Role" ("name", "description", "isSystemRole", "updatedAt") VALUES
    ('Exam Results', '', true, CURRENT_TIMESTAMP)
ON CONFLICT ("name") DO NOTHING;

UPDATE "Role"
   SET "description" = 'Uploads, publishes and withdraws semester results, and manages the accounts of the exam cell.',
       "updatedAt" = CURRENT_TIMESTAMP
 WHERE "name" = 'Exam Results';

INSERT INTO "RolePermission" ("roleId", "permissionId")
SELECT r."id", p."id" FROM "Role" r, "Permission" p
 WHERE r."name" = 'Exam Results' AND p."key" LIKE 'exam\_results.%'
ON CONFLICT DO NOTHING;

-- Whoever managed the accounts keeps working, now with the one role.
INSERT INTO "AdminRole" ("adminId", "roleId")
SELECT ar."adminId", one."id"
  FROM "AdminRole" ar
  JOIN "Role" old ON old."id" = ar."roleId" AND old."name" = 'Exam Results Admin'
 CROSS JOIN "Role" one
 WHERE one."name" = 'Exam Results'
ON CONFLICT DO NOTHING;

DELETE FROM "Role" WHERE "name" = 'Exam Results Admin';
