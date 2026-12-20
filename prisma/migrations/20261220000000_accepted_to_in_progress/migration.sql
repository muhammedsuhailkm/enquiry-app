-- Accepting a quote now starts the project: ACCEPTED is replaced by IN_PROGRESS
-- (followed by ON_HOLD / COMPLETED / CANCELLED). Status columns are plain VARCHAR(20)
-- validated in src/lib/constants.ts, so this is a data-only migration.

-- Accepted enquiries become running projects. IN_PROGRESS is not a closed state, so closedAt
-- is cleared (the acceptance time stays in EnquiryStatusHistory.changedAt).
UPDATE "Enquiry" SET "status" = 'IN_PROGRESS', "closedAt" = NULL WHERE "status" = 'ACCEPTED';

-- Keep the history consistent with the new status names: the event that accepted a quote is
-- the one that put the project in progress (same time, user, quote number and remarks).
UPDATE "EnquiryStatusHistory" SET "toStatus" = 'IN_PROGRESS' WHERE "toStatus" = 'ACCEPTED';
UPDATE "EnquiryStatusHistory" SET "fromStatus" = 'IN_PROGRESS' WHERE "fromStatus" = 'ACCEPTED';
