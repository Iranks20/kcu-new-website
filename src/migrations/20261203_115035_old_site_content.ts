import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "leadership_quality_assurance_functions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "admissions_fee_responsibilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "admissions_fee_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "student_life_guild_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "students_parents_dean_of_students_commitments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "students_parents_dean_of_students_student_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "students_parents_dean_of_students_office_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "students_parents_counselling_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "students_parents_counselling_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "students_parents_counselling_concern_areas_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "students_parents_counselling_concern_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"summary" varchar
  );
  
  CREATE TABLE "students_parents_graduation_clearance_offices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "students_parents_graduation_fees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"covers" varchar
  );
  
  CREATE TABLE "students_parents_graduation_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "students_parents_graduation_guidelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "library_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "library_e_resource_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "library_rules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "library_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar NOT NULL,
  	"a" varchar NOT NULL
  );
  
  ALTER TABLE "alumni_page_spotlight" ALTER COLUMN "programme" DROP NOT NULL;
  ALTER TABLE "leadership" ADD COLUMN "quality_assurance_intro" varchar;
  ALTER TABLE "leadership" ADD COLUMN "quality_assurance_message_person_id" integer;
  ALTER TABLE "leadership" ADD COLUMN "quality_assurance_message_role" varchar;
  ALTER TABLE "leadership" ADD COLUMN "quality_assurance_message_heading" varchar;
  ALTER TABLE "leadership" ADD COLUMN "quality_assurance_message_message" varchar;
  ALTER TABLE "admissions" ADD COLUMN "fees_intro" varchar;
  ALTER TABLE "admissions" ADD COLUMN "fees_info" varchar;
  ALTER TABLE "student_life" ADD COLUMN "guild_intro" varchar;
  ALTER TABLE "student_life" ADD COLUMN "guild_about" varchar;
  ALTER TABLE "student_life" ADD COLUMN "guild_message_person_id" integer;
  ALTER TABLE "student_life" ADD COLUMN "guild_message_role" varchar;
  ALTER TABLE "student_life" ADD COLUMN "guild_message_heading" varchar;
  ALTER TABLE "student_life" ADD COLUMN "guild_message_message" varchar;
  ALTER TABLE "student_life" ADD COLUMN "guild_message_sign_off" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "dean_of_students_intro" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "dean_of_students_message_person_id" integer;
  ALTER TABLE "students_parents" ADD COLUMN "dean_of_students_message_role" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "dean_of_students_message_heading" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "dean_of_students_message_message" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_intro" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_message_person_id" integer;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_message_role" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_message_heading" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_message_message" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_vision" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_mission" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_location" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_days" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_time" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "counselling_closing" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "graduation_intro" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "graduation_eligibility" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "graduation_clearance_text" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "graduation_clearance_form_id" integer;
  ALTER TABLE "students_parents" ADD COLUMN "graduation_list_title" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "graduation_list_text" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "graduation_list_note" varchar;
  ALTER TABLE "students_parents" ADD COLUMN "graduation_list_file_id" integer;
  ALTER TABLE "library" ADD COLUMN "welcome" varchar;
  ALTER TABLE "library" ADD COLUMN "theme" varchar;
  ALTER TABLE "library" ADD COLUMN "vision" varchar;
  ALTER TABLE "library" ADD COLUMN "mission" varchar;
  ALTER TABLE "alumni_page_spotlight" ADD COLUMN "photo_id" integer;
  ALTER TABLE "leadership_quality_assurance_functions" ADD CONSTRAINT "leadership_quality_assurance_functions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leadership"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_fee_responsibilities" ADD CONSTRAINT "admissions_fee_responsibilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_fee_categories" ADD CONSTRAINT "admissions_fee_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "student_life_guild_areas" ADD CONSTRAINT "student_life_guild_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."student_life"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_dean_of_students_commitments" ADD CONSTRAINT "students_parents_dean_of_students_commitments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_dean_of_students_student_actions" ADD CONSTRAINT "students_parents_dean_of_students_student_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_dean_of_students_office_areas" ADD CONSTRAINT "students_parents_dean_of_students_office_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_counselling_values" ADD CONSTRAINT "students_parents_counselling_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_counselling_channels" ADD CONSTRAINT "students_parents_counselling_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_counselling_concern_areas_items" ADD CONSTRAINT "students_parents_counselling_concern_areas_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents_counselling_concern_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_counselling_concern_areas" ADD CONSTRAINT "students_parents_counselling_concern_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_graduation_clearance_offices" ADD CONSTRAINT "students_parents_graduation_clearance_offices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_graduation_fees" ADD CONSTRAINT "students_parents_graduation_fees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_graduation_checklist" ADD CONSTRAINT "students_parents_graduation_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_graduation_guidelines" ADD CONSTRAINT "students_parents_graduation_guidelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "library_values" ADD CONSTRAINT "library_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."library"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "library_e_resource_steps" ADD CONSTRAINT "library_e_resource_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."library"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "library_rules" ADD CONSTRAINT "library_rules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."library"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "library_faqs" ADD CONSTRAINT "library_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."library"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "leadership_quality_assurance_functions_order_idx" ON "leadership_quality_assurance_functions" USING btree ("_order");
  CREATE INDEX "leadership_quality_assurance_functions_parent_id_idx" ON "leadership_quality_assurance_functions" USING btree ("_parent_id");
  CREATE INDEX "admissions_fee_responsibilities_order_idx" ON "admissions_fee_responsibilities" USING btree ("_order");
  CREATE INDEX "admissions_fee_responsibilities_parent_id_idx" ON "admissions_fee_responsibilities" USING btree ("_parent_id");
  CREATE INDEX "admissions_fee_categories_order_idx" ON "admissions_fee_categories" USING btree ("_order");
  CREATE INDEX "admissions_fee_categories_parent_id_idx" ON "admissions_fee_categories" USING btree ("_parent_id");
  CREATE INDEX "student_life_guild_areas_order_idx" ON "student_life_guild_areas" USING btree ("_order");
  CREATE INDEX "student_life_guild_areas_parent_id_idx" ON "student_life_guild_areas" USING btree ("_parent_id");
  CREATE INDEX "students_parents_dean_of_students_commitments_order_idx" ON "students_parents_dean_of_students_commitments" USING btree ("_order");
  CREATE INDEX "students_parents_dean_of_students_commitments_parent_id_idx" ON "students_parents_dean_of_students_commitments" USING btree ("_parent_id");
  CREATE INDEX "students_parents_dean_of_students_student_actions_order_idx" ON "students_parents_dean_of_students_student_actions" USING btree ("_order");
  CREATE INDEX "students_parents_dean_of_students_student_actions_parent_id_idx" ON "students_parents_dean_of_students_student_actions" USING btree ("_parent_id");
  CREATE INDEX "students_parents_dean_of_students_office_areas_order_idx" ON "students_parents_dean_of_students_office_areas" USING btree ("_order");
  CREATE INDEX "students_parents_dean_of_students_office_areas_parent_id_idx" ON "students_parents_dean_of_students_office_areas" USING btree ("_parent_id");
  CREATE INDEX "students_parents_counselling_values_order_idx" ON "students_parents_counselling_values" USING btree ("_order");
  CREATE INDEX "students_parents_counselling_values_parent_id_idx" ON "students_parents_counselling_values" USING btree ("_parent_id");
  CREATE INDEX "students_parents_counselling_channels_order_idx" ON "students_parents_counselling_channels" USING btree ("_order");
  CREATE INDEX "students_parents_counselling_channels_parent_id_idx" ON "students_parents_counselling_channels" USING btree ("_parent_id");
  CREATE INDEX "students_parents_counselling_concern_areas_items_order_idx" ON "students_parents_counselling_concern_areas_items" USING btree ("_order");
  CREATE INDEX "students_parents_counselling_concern_areas_items_parent_id_idx" ON "students_parents_counselling_concern_areas_items" USING btree ("_parent_id");
  CREATE INDEX "students_parents_counselling_concern_areas_order_idx" ON "students_parents_counselling_concern_areas" USING btree ("_order");
  CREATE INDEX "students_parents_counselling_concern_areas_parent_id_idx" ON "students_parents_counselling_concern_areas" USING btree ("_parent_id");
  CREATE INDEX "students_parents_graduation_clearance_offices_order_idx" ON "students_parents_graduation_clearance_offices" USING btree ("_order");
  CREATE INDEX "students_parents_graduation_clearance_offices_parent_id_idx" ON "students_parents_graduation_clearance_offices" USING btree ("_parent_id");
  CREATE INDEX "students_parents_graduation_fees_order_idx" ON "students_parents_graduation_fees" USING btree ("_order");
  CREATE INDEX "students_parents_graduation_fees_parent_id_idx" ON "students_parents_graduation_fees" USING btree ("_parent_id");
  CREATE INDEX "students_parents_graduation_checklist_order_idx" ON "students_parents_graduation_checklist" USING btree ("_order");
  CREATE INDEX "students_parents_graduation_checklist_parent_id_idx" ON "students_parents_graduation_checklist" USING btree ("_parent_id");
  CREATE INDEX "students_parents_graduation_guidelines_order_idx" ON "students_parents_graduation_guidelines" USING btree ("_order");
  CREATE INDEX "students_parents_graduation_guidelines_parent_id_idx" ON "students_parents_graduation_guidelines" USING btree ("_parent_id");
  CREATE INDEX "library_values_order_idx" ON "library_values" USING btree ("_order");
  CREATE INDEX "library_values_parent_id_idx" ON "library_values" USING btree ("_parent_id");
  CREATE INDEX "library_e_resource_steps_order_idx" ON "library_e_resource_steps" USING btree ("_order");
  CREATE INDEX "library_e_resource_steps_parent_id_idx" ON "library_e_resource_steps" USING btree ("_parent_id");
  CREATE INDEX "library_rules_order_idx" ON "library_rules" USING btree ("_order");
  CREATE INDEX "library_rules_parent_id_idx" ON "library_rules" USING btree ("_parent_id");
  CREATE INDEX "library_faqs_order_idx" ON "library_faqs" USING btree ("_order");
  CREATE INDEX "library_faqs_parent_id_idx" ON "library_faqs" USING btree ("_parent_id");
  ALTER TABLE "leadership" ADD CONSTRAINT "leadership_quality_assurance_message_person_id_people_id_fk" FOREIGN KEY ("quality_assurance_message_person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "student_life" ADD CONSTRAINT "student_life_guild_message_person_id_people_id_fk" FOREIGN KEY ("guild_message_person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "students_parents" ADD CONSTRAINT "students_parents_counselling_message_person_id_people_id_fk" FOREIGN KEY ("counselling_message_person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "students_parents" ADD CONSTRAINT "students_parents_graduation_clearance_form_id_media_id_fk" FOREIGN KEY ("graduation_clearance_form_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "students_parents" ADD CONSTRAINT "students_parents_graduation_list_file_id_media_id_fk" FOREIGN KEY ("graduation_list_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "students_parents" ADD CONSTRAINT "students_parents_dean_of_students_message_person_id_d2d8e0bb_fk" FOREIGN KEY ("dean_of_students_message_person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "alumni_page_spotlight" ADD CONSTRAINT "alumni_page_spotlight_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "leadership_quality_assurance_message_quality_assurance_m_idx" ON "leadership" USING btree ("quality_assurance_message_person_id");
  CREATE INDEX "student_life_guild_message_guild_message_person_idx" ON "student_life" USING btree ("guild_message_person_id");
  CREATE INDEX "students_parents_dean_of_students_message_dean_of_studen_idx" ON "students_parents" USING btree ("dean_of_students_message_person_id");
  CREATE INDEX "students_parents_counselling_message_counselling_message_idx" ON "students_parents" USING btree ("counselling_message_person_id");
  CREATE INDEX "students_parents_graduation_graduation_clearance_form_idx" ON "students_parents" USING btree ("graduation_clearance_form_id");
  CREATE INDEX "students_parents_graduation_graduation_list_file_idx" ON "students_parents" USING btree ("graduation_list_file_id");
  CREATE INDEX "alumni_page_spotlight_photo_idx" ON "alumni_page_spotlight" USING btree ("photo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "leadership_quality_assurance_functions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "admissions_fee_responsibilities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "admissions_fee_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "student_life_guild_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_dean_of_students_commitments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_dean_of_students_student_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_dean_of_students_office_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_counselling_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_counselling_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_counselling_concern_areas_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_counselling_concern_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_graduation_clearance_offices" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_graduation_fees" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_graduation_checklist" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "students_parents_graduation_guidelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "library_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "library_e_resource_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "library_rules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "library_faqs" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "leadership_quality_assurance_functions" CASCADE;
  DROP TABLE "admissions_fee_responsibilities" CASCADE;
  DROP TABLE "admissions_fee_categories" CASCADE;
  DROP TABLE "student_life_guild_areas" CASCADE;
  DROP TABLE "students_parents_dean_of_students_commitments" CASCADE;
  DROP TABLE "students_parents_dean_of_students_student_actions" CASCADE;
  DROP TABLE "students_parents_dean_of_students_office_areas" CASCADE;
  DROP TABLE "students_parents_counselling_values" CASCADE;
  DROP TABLE "students_parents_counselling_channels" CASCADE;
  DROP TABLE "students_parents_counselling_concern_areas_items" CASCADE;
  DROP TABLE "students_parents_counselling_concern_areas" CASCADE;
  DROP TABLE "students_parents_graduation_clearance_offices" CASCADE;
  DROP TABLE "students_parents_graduation_fees" CASCADE;
  DROP TABLE "students_parents_graduation_checklist" CASCADE;
  DROP TABLE "students_parents_graduation_guidelines" CASCADE;
  DROP TABLE "library_values" CASCADE;
  DROP TABLE "library_e_resource_steps" CASCADE;
  DROP TABLE "library_rules" CASCADE;
  DROP TABLE "library_faqs" CASCADE;
  ALTER TABLE "leadership" DROP CONSTRAINT "leadership_quality_assurance_message_person_id_people_id_fk";
  
  ALTER TABLE "student_life" DROP CONSTRAINT "student_life_guild_message_person_id_people_id_fk";
  
  ALTER TABLE "students_parents" DROP CONSTRAINT "students_parents_counselling_message_person_id_people_id_fk";
  
  ALTER TABLE "students_parents" DROP CONSTRAINT "students_parents_graduation_clearance_form_id_media_id_fk";
  
  ALTER TABLE "students_parents" DROP CONSTRAINT "students_parents_graduation_list_file_id_media_id_fk";
  
  ALTER TABLE "students_parents" DROP CONSTRAINT "students_parents_dean_of_students_message_person_id_d2d8e0bb_fk";
  
  ALTER TABLE "alumni_page_spotlight" DROP CONSTRAINT "alumni_page_spotlight_photo_id_media_id_fk";
  
  DROP INDEX "leadership_quality_assurance_message_quality_assurance_m_idx";
  DROP INDEX "student_life_guild_message_guild_message_person_idx";
  DROP INDEX "students_parents_dean_of_students_message_dean_of_studen_idx";
  DROP INDEX "students_parents_counselling_message_counselling_message_idx";
  DROP INDEX "students_parents_graduation_graduation_clearance_form_idx";
  DROP INDEX "students_parents_graduation_graduation_list_file_idx";
  DROP INDEX "alumni_page_spotlight_photo_idx";
  ALTER TABLE "alumni_page_spotlight" ALTER COLUMN "programme" SET NOT NULL;
  ALTER TABLE "leadership" DROP COLUMN "quality_assurance_intro";
  ALTER TABLE "leadership" DROP COLUMN "quality_assurance_message_person_id";
  ALTER TABLE "leadership" DROP COLUMN "quality_assurance_message_role";
  ALTER TABLE "leadership" DROP COLUMN "quality_assurance_message_heading";
  ALTER TABLE "leadership" DROP COLUMN "quality_assurance_message_message";
  ALTER TABLE "admissions" DROP COLUMN "fees_intro";
  ALTER TABLE "admissions" DROP COLUMN "fees_info";
  ALTER TABLE "student_life" DROP COLUMN "guild_intro";
  ALTER TABLE "student_life" DROP COLUMN "guild_about";
  ALTER TABLE "student_life" DROP COLUMN "guild_message_person_id";
  ALTER TABLE "student_life" DROP COLUMN "guild_message_role";
  ALTER TABLE "student_life" DROP COLUMN "guild_message_heading";
  ALTER TABLE "student_life" DROP COLUMN "guild_message_message";
  ALTER TABLE "student_life" DROP COLUMN "guild_message_sign_off";
  ALTER TABLE "students_parents" DROP COLUMN "dean_of_students_intro";
  ALTER TABLE "students_parents" DROP COLUMN "dean_of_students_message_person_id";
  ALTER TABLE "students_parents" DROP COLUMN "dean_of_students_message_role";
  ALTER TABLE "students_parents" DROP COLUMN "dean_of_students_message_heading";
  ALTER TABLE "students_parents" DROP COLUMN "dean_of_students_message_message";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_intro";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_message_person_id";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_message_role";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_message_heading";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_message_message";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_vision";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_mission";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_location";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_days";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_time";
  ALTER TABLE "students_parents" DROP COLUMN "counselling_closing";
  ALTER TABLE "students_parents" DROP COLUMN "graduation_intro";
  ALTER TABLE "students_parents" DROP COLUMN "graduation_eligibility";
  ALTER TABLE "students_parents" DROP COLUMN "graduation_clearance_text";
  ALTER TABLE "students_parents" DROP COLUMN "graduation_clearance_form_id";
  ALTER TABLE "students_parents" DROP COLUMN "graduation_list_title";
  ALTER TABLE "students_parents" DROP COLUMN "graduation_list_text";
  ALTER TABLE "students_parents" DROP COLUMN "graduation_list_note";
  ALTER TABLE "students_parents" DROP COLUMN "graduation_list_file_id";
  ALTER TABLE "library" DROP COLUMN "welcome";
  ALTER TABLE "library" DROP COLUMN "theme";
  ALTER TABLE "library" DROP COLUMN "vision";
  ALTER TABLE "library" DROP COLUMN "mission";
  ALTER TABLE "alumni_page_spotlight" DROP COLUMN "photo_id";`)
}
