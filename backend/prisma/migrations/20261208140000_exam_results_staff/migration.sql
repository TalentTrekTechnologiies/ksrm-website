-- A temporary password must be replaced at the first sign-in. Existing accounts are not affected.
ALTER TABLE "Admin" ADD COLUMN "mustChangePassword" BOOLEAN NOT NULL DEFAULT false;

-- Whoever gives and removes access to results cannot upload or publish them.
INSERT INTO "Permission" ("key", "description") VALUES
    ('exam_results.staff', 'Give and remove access to exam results')
ON CONFLICT ("key") DO NOTHING;

INSERT INTO "Role" ("name", "description", "isSystemRole", "updatedAt") VALUES
    ('Exam Results Admin', 'Adds exam cell staff, resets their passwords and removes their access. Sees results, cannot upload or publish them.', true, CURRENT_TIMESTAMP)
ON CONFLICT ("name") DO NOTHING;

INSERT INTO "RolePermission" ("roleId", "permissionId")
SELECT r."id", p."id" FROM "Role" r, "Permission" p
 WHERE r."name" = 'Exam Results Admin' AND p."key" IN ('exam_results.view', 'exam_results.staff')
ON CONFLICT DO NOTHING;
