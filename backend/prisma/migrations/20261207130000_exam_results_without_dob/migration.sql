-- A hall ticket number alone shows a published result (decided on 7 December 2026).
-- Nothing about dates of birth is kept.
ALTER TABLE "ResultStudent" DROP COLUMN "dobHash";
DROP TABLE "ResultLookupAttempt";
