import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Intake campaign: "Applications close" and "Classes start" become optional, so the site can say
// "applications open" until Admissions confirms the dates.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "intake_campaign" ALTER COLUMN "closes" DROP NOT NULL;
  ALTER TABLE "intake_campaign" ALTER COLUMN "starts" DROP NOT NULL;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "intake_campaign" SET "closes" = COALESCE("closes", now()), "starts" = COALESCE("starts", now());
  ALTER TABLE "intake_campaign" ALTER COLUMN "closes" SET NOT NULL;
  ALTER TABLE "intake_campaign" ALTER COLUMN "starts" SET NOT NULL;`)
}
