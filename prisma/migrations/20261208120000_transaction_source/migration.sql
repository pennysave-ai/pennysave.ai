-- How a transaction came in: "wallet" for a payment the Apple Pay automation logged, null for one
-- entered in the app. Set on create, never edited. Read by the app to mark auto-imported rows with
-- the contactless glyph, on every member's device.
-- No backfill: earlier rows' source isn't known.

-- AlterTable
ALTER TABLE "Transaction" ADD COLUMN "source" TEXT;
