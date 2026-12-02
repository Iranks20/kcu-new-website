import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_news_category" AS ENUM('Academics', 'Announcements', 'Community', 'Community Outreach', 'Energy', 'Events', 'Graduation', 'International', 'Leadership', 'Partnerships', 'Research', 'Student Financing', 'Student Life');
  CREATE TYPE "public"."enum_news_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__news_v_version_category" AS ENUM('Academics', 'Announcements', 'Community', 'Community Outreach', 'Energy', 'Events', 'Graduation', 'International', 'Leadership', 'Partnerships', 'Research', 'Student Financing', 'Student Life');
  CREATE TYPE "public"."enum__news_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_events_category" AS ENUM('Admissions', 'Academic', 'Public Lecture', 'Student Life', 'Ceremony');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_category" AS ENUM('Admissions', 'Academic', 'Public Lecture', 'Student Life', 'Ceremony');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_programmes_level" AS ENUM('degree', 'diploma', 'hec', 'certificate');
  CREATE TYPE "public"."enum_programmes_fees_per" AS ENUM('semester', 'course');
  CREATE TYPE "public"."enum_publications_type" AS ENUM('Journal article', 'Conference paper', 'Conference presentation', 'Innovation', 'Report', 'Book chapter');
  CREATE TYPE "public"."enum_research_projects_status" AS ENUM('Ongoing', 'Recognised', 'Completed');
  CREATE TYPE "public"."enum_people_unit" AS ENUM('management', 'quality-assurance', 'academic', 'governance', 'guild', 'other');
  CREATE TYPE "public"."enum_stories_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__stories_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_vacancies_type" AS ENUM('Full-time', 'Part-time', 'Contract', 'Internship');
  CREATE TYPE "public"."enum_vacancies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__vacancies_v_version_type" AS ENUM('Full-time', 'Part-time', 'Contract', 'Internship');
  CREATE TYPE "public"."enum__vacancies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_student_life_clubs_type" AS ENUM('Sport', 'Service', 'Faith', 'Professional', 'Culture');
  CREATE TYPE "public"."enum_academic_calendar_terms_items_kind" AS ENUM('Semester', 'Registration', 'Exams', 'Holiday', 'Ceremony', 'Admissions');
  CREATE TABLE "news_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "news_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar
  );
  
  CREATE TABLE "news" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"excerpt" varchar,
  	"image_id" integer,
  	"image_alt" varchar,
  	"body" jsonb,
  	"date" timestamp(3) with time zone,
  	"category" "enum_news_category",
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"external_url" varchar,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_news_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_news_v_version_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_news_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_news_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_image_id" integer,
  	"version_image_alt" varchar,
  	"version_body" jsonb,
  	"version_date" timestamp(3) with time zone,
  	"version_category" "enum__news_v_version_category",
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_external_url" varchar,
  	"version_needs_review" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__news_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"description" jsonb,
  	"image_id" integer,
  	"date" timestamp(3) with time zone,
  	"time" varchar,
  	"location" varchar,
  	"category" "enum_events_category",
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_events_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_description" jsonb,
  	"version_image_id" integer,
  	"version_date" timestamp(3) with time zone,
  	"version_time" varchar,
  	"version_location" varchar,
  	"version_category" "enum__events_v_version_category",
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_needs_review" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "newsletters" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"file_id" integer NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "schools_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "schools_departments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"text" varchar,
  	"head_id" integer
  );
  
  CREATE TABLE "schools_staff" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"person_id" integer,
  	"role" varchar NOT NULL,
  	"department" varchar
  );
  
  CREATE TABLE "schools" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"short_name" varchar NOT NULL,
  	"founded" varchar,
  	"tagline" varchar NOT NULL,
  	"description" jsonb NOT NULL,
  	"image_id" integer NOT NULL,
  	"dean_person_id" integer,
  	"dean_title" varchar NOT NULL,
  	"dean_message" jsonb,
  	"dean_message_is_draft" boolean DEFAULT true,
  	"contact_office" varchar,
  	"contact_email" varchar,
  	"contact_phone" varchar,
  	"contact_hours" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "programmes_subjects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "programmes_structure" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"stage" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "programmes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"code" varchar NOT NULL,
  	"level" "enum_programmes_level" NOT NULL,
  	"duration" varchar NOT NULL,
  	"school_id" integer NOT NULL,
  	"overview" varchar NOT NULL,
  	"fees_local" varchar NOT NULL,
  	"fees_international" varchar NOT NULL,
  	"fees_per" "enum_programmes_fees_per" DEFAULT 'semester' NOT NULL,
  	"registration" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "programmes_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "publications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"venue" varchar NOT NULL,
  	"year" varchar NOT NULL,
  	"type" "enum_publications_type" NOT NULL,
  	"school_id" integer NOT NULL,
  	"href" varchar,
  	"order" numeric DEFAULT 0,
  	"sample" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "research_centres" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"school_id" integer NOT NULL,
  	"focus" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "research_centres_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "research_projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"school_id" integer NOT NULL,
  	"status" "enum_research_projects_status" NOT NULL,
  	"news_id" integer,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "people" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"photo_id" integer,
  	"unit" "enum_people_unit" DEFAULT 'other' NOT NULL,
  	"school_id" integer,
  	"department" varchar,
  	"email" varchar,
  	"bio" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"sample" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "stories_day" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"time" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "stories_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "stories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"programme_id" integer,
  	"stage" varchar,
  	"from" varchar,
  	"quote" varchar,
  	"summary" varchar,
  	"image_id" integer,
  	"image_alt" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"sample" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_stories_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_stories_v_version_day" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"time" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_stories_v_version_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_stories_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_programme_id" integer,
  	"version_stage" varchar,
  	"version_from" varchar,
  	"version_quote" varchar,
  	"version_summary" varchar,
  	"version_image_id" integer,
  	"version_image_alt" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_sample" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__stories_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "scholarships_criteria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "scholarships" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"audience" varchar NOT NULL,
  	"deadline" varchar NOT NULL,
  	"href" varchar,
  	"order" numeric DEFAULT 0,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "vacancies_requirements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "vacancies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"department" varchar,
  	"summary" varchar,
  	"pdf_id" integer,
  	"deadline" timestamp(3) with time zone,
  	"type" "enum_vacancies_type" DEFAULT 'Full-time',
  	"location" varchar DEFAULT 'KCU Main Campus - Bunga',
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_vacancies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_vacancies_v_version_requirements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_vacancies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_department" varchar,
  	"version_summary" varchar,
  	"version_pdf_id" integer,
  	"version_deadline" timestamp(3) with time zone,
  	"version_type" "enum__vacancies_v_version_type" DEFAULT 'Full-time',
  	"version_location" varchar DEFAULT 'KCU Main Campus - Bunga',
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__vacancies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "gallery" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"album" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "partners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"country" varchar NOT NULL,
  	"logo_id" integer NOT NULL,
  	"dark" boolean DEFAULT false,
  	"website" varchar,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tour_stops" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"area" varchar NOT NULL,
  	"image_id" integer NOT NULL,
  	"alt" varchar,
  	"text" varchar NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tour_stops_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"source_path" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"news_id" integer,
  	"events_id" integer,
  	"newsletters_id" integer,
  	"schools_id" integer,
  	"programmes_id" integer,
  	"publications_id" integer,
  	"research_centres_id" integer,
  	"research_projects_id" integer,
  	"people_id" integer,
  	"stories_id" integer,
  	"scholarships_id" integer,
  	"vacancies_id" integer,
  	"gallery_id" integer,
  	"partners_id" integer,
  	"tour_stops_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "homepage_proof_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"big" varchar NOT NULL,
  	"line" varchar NOT NULL,
  	"source" varchar NOT NULL,
  	"href" varchar
  );
  
  CREATE TABLE "homepage_research_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"image_id" integer,
  	"href" varchar
  );
  
  CREATE TABLE "homepage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "homepage_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"news_id" integer
  );
  
  CREATE TABLE "about_university_core_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "about_university_why_kcu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "about_university_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "about_university_fact_sheet" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "about_university_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "about_university_accreditations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "about_university_recognition" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"short" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "about_university" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"mission" varchar NOT NULL,
  	"vision" varchar NOT NULL,
  	"latest_graduation_name" varchar,
  	"latest_graduation_date" varchar,
  	"latest_graduation_graduates" varchar,
  	"latest_graduation_doctors" varchar,
  	"latest_graduation_story_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_university_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "about_university_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"news_id" integer
  );
  
  CREATE TABLE "leadership_strategic_priorities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "leadership_management" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"person_id" integer NOT NULL,
  	"role" varchar NOT NULL
  );
  
  CREATE TABLE "leadership_trustees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"person_id" integer NOT NULL,
  	"role" varchar NOT NULL
  );
  
  CREATE TABLE "leadership_council" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"person_id" integer NOT NULL,
  	"role" varchar NOT NULL
  );
  
  CREATE TABLE "leadership_guild_leaders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"person_id" integer NOT NULL,
  	"role" varchar NOT NULL
  );
  
  CREATE TABLE "leadership_guild_cabinet" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"person_id" integer NOT NULL,
  	"role" varchar NOT NULL
  );
  
  CREATE TABLE "leadership_qa_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"person_id" integer NOT NULL,
  	"role" varchar NOT NULL
  );
  
  CREATE TABLE "leadership" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"vice_chancellor_person_id" integer NOT NULL,
  	"vice_chancellor_message" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "admissions_intakes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"status" varchar NOT NULL,
  	"opens" varchar,
  	"closes" varchar,
  	"starts" varchar
  );
  
  CREATE TABLE "admissions_application_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "admissions_join_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "admissions_required_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "admissions_entry_requirements_degree" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "admissions_entry_requirements_diploma" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "admissions_entry_requirements_hec" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "admissions_entry_requirements_certificate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "admissions_funding" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "admissions_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar NOT NULL,
  	"a" varchar NOT NULL
  );
  
  CREATE TABLE "admissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "intake_campaign_featured" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"programme_id" integer NOT NULL,
  	"tagline" varchar NOT NULL,
  	"image_id" integer NOT NULL,
  	"image_alt" varchar
  );
  
  CREATE TABLE "intake_campaign_flyers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"file_id" integer NOT NULL
  );
  
  CREATE TABLE "intake_campaign" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"closes" timestamp(3) with time zone NOT NULL,
  	"starts" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "student_life_clubs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"type" "enum_student_life_clubs_type" NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "student_life_accommodation" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"price" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "student_life_support_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "student_life" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"campus_tour_title" varchar,
  	"campus_tour_caption" varchar,
  	"campus_tour_video_webm_id" integer,
  	"campus_tour_video_mp4_id" integer,
  	"campus_tour_poster_id" integer,
  	"campus_tour_duration" varchar,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "students_parents_student_portals" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "students_parents_student_tasks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "students_parents_fee_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "students_parents_student_support" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "students_parents_parent_reasons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "students_parents_parent_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"q" varchar NOT NULL,
  	"a" varchar NOT NULL
  );
  
  CREATE TABLE "students_parents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "library_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"days" varchar NOT NULL,
  	"time" varchar NOT NULL
  );
  
  CREATE TABLE "library_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "library" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"librarian_person_id" integer,
  	"librarian_role" varchar,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "research_page_research_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "research_page_research_support" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "research_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"director_person_id" integer,
  	"director_role" varchar,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "postgraduate_programmes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"school_id" integer,
  	"duration" varchar,
  	"mode" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "postgraduate" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"intro" varchar NOT NULL,
  	"status" varchar,
  	"director_person_id" integer,
  	"director_role" varchar,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "alumni_page_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "alumni_page_spotlight" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"programme" varchar NOT NULL,
  	"now" varchar,
  	"quote" varchar,
  	"sample" boolean DEFAULT false
  );
  
  CREATE TABLE "alumni_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"graduates" varchar,
  	"ceremonies" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "outcomes_press_outcome_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "outcomes_press_destinations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"school_id" integer NOT NULL
  );
  
  CREATE TABLE "outcomes_press_brand_assets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"file_id" integer NOT NULL
  );
  
  CREATE TABLE "outcomes_press_brand_colours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"hex" varchar NOT NULL
  );
  
  CREATE TABLE "outcomes_press" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"outcomes_note" varchar,
  	"press_contact_person_id" integer,
  	"press_contact_role" varchar,
  	"press_contact_email" varchar,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "outcomes_press_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "academic_calendar_terms_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"start" timestamp(3) with time zone NOT NULL,
  	"end" timestamp(3) with time zone,
  	"kind" "enum_academic_calendar_terms_items_kind" NOT NULL
  );
  
  CREATE TABLE "academic_calendar_terms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"summary" varchar
  );
  
  CREATE TABLE "academic_calendar" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"academic_year" varchar NOT NULL,
  	"needs_review" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_portals" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"short_name" varchar NOT NULL,
  	"motto" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"apply_url" varchar NOT NULL,
  	"chat_url" varchar,
  	"policies_url" varchar,
  	"current_intake_name" varchar NOT NULL,
  	"current_intake_status" varchar NOT NULL,
  	"contact_phone" varchar NOT NULL,
  	"contact_phone2" varchar,
  	"contact_email" varchar NOT NULL,
  	"contact_email2" varchar,
  	"contact_admissions_email" varchar,
  	"contact_careers_email" varchar,
  	"contact_alumni_email" varchar,
  	"contact_address" varchar NOT NULL,
  	"contact_map_url" varchar,
  	"contact_hours" varchar,
  	"whatsapp_number" varchar,
  	"whatsapp_display" varchar,
  	"whatsapp_message" varchar,
  	"social_x" varchar,
  	"social_facebook" varchar,
  	"social_linkedin" varchar,
  	"social_youtube" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "navigation_main_nav_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_main_nav_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_main_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"intro" varchar,
  	"feature_title" varchar,
  	"feature_text" varchar,
  	"feature_href" varchar,
  	"feature_image_id" integer
  );
  
  CREATE TABLE "navigation_audience_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_footer_nav_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_footer_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "news_highlights" ADD CONSTRAINT "news_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news_gallery" ADD CONSTRAINT "news_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news_gallery" ADD CONSTRAINT "news_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news" ADD CONSTRAINT "news_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v_version_highlights" ADD CONSTRAINT "_news_v_version_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v_version_gallery" ADD CONSTRAINT "_news_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v_version_gallery" ADD CONSTRAINT "_news_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_parent_id_news_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."news"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "newsletters" ADD CONSTRAINT "newsletters_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "schools_highlights" ADD CONSTRAINT "schools_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."schools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "schools_departments" ADD CONSTRAINT "schools_departments_head_id_people_id_fk" FOREIGN KEY ("head_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "schools_departments" ADD CONSTRAINT "schools_departments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."schools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "schools_staff" ADD CONSTRAINT "schools_staff_person_id_people_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "schools_staff" ADD CONSTRAINT "schools_staff_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."schools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "schools" ADD CONSTRAINT "schools_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "schools" ADD CONSTRAINT "schools_dean_person_id_people_id_fk" FOREIGN KEY ("dean_person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "programmes_subjects" ADD CONSTRAINT "programmes_subjects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programmes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programmes_structure" ADD CONSTRAINT "programmes_structure_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programmes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programmes" ADD CONSTRAINT "programmes_school_id_schools_id_fk" FOREIGN KEY ("school_id") REFERENCES "public"."schools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "programmes_texts" ADD CONSTRAINT "programmes_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programmes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "publications" ADD CONSTRAINT "publications_school_id_schools_id_fk" FOREIGN KEY ("school_id") REFERENCES "public"."schools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "research_centres" ADD CONSTRAINT "research_centres_school_id_schools_id_fk" FOREIGN KEY ("school_id") REFERENCES "public"."schools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "research_centres_texts" ADD CONSTRAINT "research_centres_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."research_centres"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "research_projects" ADD CONSTRAINT "research_projects_school_id_schools_id_fk" FOREIGN KEY ("school_id") REFERENCES "public"."schools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "research_projects" ADD CONSTRAINT "research_projects_news_id_news_id_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "people" ADD CONSTRAINT "people_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "people" ADD CONSTRAINT "people_school_id_schools_id_fk" FOREIGN KEY ("school_id") REFERENCES "public"."schools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "stories_day" ADD CONSTRAINT "stories_day_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stories_body" ADD CONSTRAINT "stories_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stories" ADD CONSTRAINT "stories_programme_id_programmes_id_fk" FOREIGN KEY ("programme_id") REFERENCES "public"."programmes"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "stories" ADD CONSTRAINT "stories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stories_v_version_day" ADD CONSTRAINT "_stories_v_version_day_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stories_v_version_body" ADD CONSTRAINT "_stories_v_version_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stories_v" ADD CONSTRAINT "_stories_v_parent_id_stories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."stories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stories_v" ADD CONSTRAINT "_stories_v_version_programme_id_programmes_id_fk" FOREIGN KEY ("version_programme_id") REFERENCES "public"."programmes"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stories_v" ADD CONSTRAINT "_stories_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "scholarships_criteria" ADD CONSTRAINT "scholarships_criteria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."scholarships"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vacancies_requirements" ADD CONSTRAINT "vacancies_requirements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vacancies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vacancies" ADD CONSTRAINT "vacancies_pdf_id_media_id_fk" FOREIGN KEY ("pdf_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vacancies_v_version_requirements" ADD CONSTRAINT "_vacancies_v_version_requirements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_vacancies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vacancies_v" ADD CONSTRAINT "_vacancies_v_parent_id_vacancies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vacancies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vacancies_v" ADD CONSTRAINT "_vacancies_v_version_pdf_id_media_id_fk" FOREIGN KEY ("version_pdf_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gallery" ADD CONSTRAINT "gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "partners" ADD CONSTRAINT "partners_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tour_stops" ADD CONSTRAINT "tour_stops_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tour_stops_texts" ADD CONSTRAINT "tour_stops_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tour_stops"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_newsletters_fk" FOREIGN KEY ("newsletters_id") REFERENCES "public"."newsletters"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_schools_fk" FOREIGN KEY ("schools_id") REFERENCES "public"."schools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_programmes_fk" FOREIGN KEY ("programmes_id") REFERENCES "public"."programmes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_publications_fk" FOREIGN KEY ("publications_id") REFERENCES "public"."publications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_research_centres_fk" FOREIGN KEY ("research_centres_id") REFERENCES "public"."research_centres"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_research_projects_fk" FOREIGN KEY ("research_projects_id") REFERENCES "public"."research_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_people_fk" FOREIGN KEY ("people_id") REFERENCES "public"."people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_stories_fk" FOREIGN KEY ("stories_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_scholarships_fk" FOREIGN KEY ("scholarships_id") REFERENCES "public"."scholarships"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_vacancies_fk" FOREIGN KEY ("vacancies_id") REFERENCES "public"."vacancies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_gallery_fk" FOREIGN KEY ("gallery_id") REFERENCES "public"."gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tour_stops_fk" FOREIGN KEY ("tour_stops_id") REFERENCES "public"."tour_stops"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_proof_points" ADD CONSTRAINT "homepage_proof_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_research_pillars" ADD CONSTRAINT "homepage_research_pillars_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_research_pillars" ADD CONSTRAINT "homepage_research_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_university_core_values" ADD CONSTRAINT "about_university_core_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_university"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_university_why_kcu" ADD CONSTRAINT "about_university_why_kcu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_university"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_university_stats" ADD CONSTRAINT "about_university_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_university"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_university_fact_sheet" ADD CONSTRAINT "about_university_fact_sheet_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_university"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_university_history" ADD CONSTRAINT "about_university_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_university"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_university_accreditations" ADD CONSTRAINT "about_university_accreditations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_university"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_university_recognition" ADD CONSTRAINT "about_university_recognition_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_university"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_university" ADD CONSTRAINT "about_university_latest_graduation_story_id_news_id_fk" FOREIGN KEY ("latest_graduation_story_id") REFERENCES "public"."news"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_university_texts" ADD CONSTRAINT "about_university_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."about_university"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_university_rels" ADD CONSTRAINT "about_university_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."about_university"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_university_rels" ADD CONSTRAINT "about_university_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leadership_strategic_priorities" ADD CONSTRAINT "leadership_strategic_priorities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leadership"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leadership_management" ADD CONSTRAINT "leadership_management_person_id_people_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership_management" ADD CONSTRAINT "leadership_management_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leadership"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leadership_trustees" ADD CONSTRAINT "leadership_trustees_person_id_people_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership_trustees" ADD CONSTRAINT "leadership_trustees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leadership"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leadership_council" ADD CONSTRAINT "leadership_council_person_id_people_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership_council" ADD CONSTRAINT "leadership_council_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leadership"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leadership_guild_leaders" ADD CONSTRAINT "leadership_guild_leaders_person_id_people_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership_guild_leaders" ADD CONSTRAINT "leadership_guild_leaders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leadership"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leadership_guild_cabinet" ADD CONSTRAINT "leadership_guild_cabinet_person_id_people_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership_guild_cabinet" ADD CONSTRAINT "leadership_guild_cabinet_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leadership"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leadership_qa_team" ADD CONSTRAINT "leadership_qa_team_person_id_people_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leadership_qa_team" ADD CONSTRAINT "leadership_qa_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leadership"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leadership" ADD CONSTRAINT "leadership_vice_chancellor_person_id_people_id_fk" FOREIGN KEY ("vice_chancellor_person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "admissions_intakes" ADD CONSTRAINT "admissions_intakes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_application_steps" ADD CONSTRAINT "admissions_application_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_join_steps" ADD CONSTRAINT "admissions_join_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_required_documents" ADD CONSTRAINT "admissions_required_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_entry_requirements_degree" ADD CONSTRAINT "admissions_entry_requirements_degree_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_entry_requirements_diploma" ADD CONSTRAINT "admissions_entry_requirements_diploma_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_entry_requirements_hec" ADD CONSTRAINT "admissions_entry_requirements_hec_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_entry_requirements_certificate" ADD CONSTRAINT "admissions_entry_requirements_certificate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_funding" ADD CONSTRAINT "admissions_funding_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admissions_faqs" ADD CONSTRAINT "admissions_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "intake_campaign_featured" ADD CONSTRAINT "intake_campaign_featured_programme_id_programmes_id_fk" FOREIGN KEY ("programme_id") REFERENCES "public"."programmes"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "intake_campaign_featured" ADD CONSTRAINT "intake_campaign_featured_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "intake_campaign_featured" ADD CONSTRAINT "intake_campaign_featured_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."intake_campaign"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "intake_campaign_flyers" ADD CONSTRAINT "intake_campaign_flyers_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "intake_campaign_flyers" ADD CONSTRAINT "intake_campaign_flyers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."intake_campaign"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "student_life_clubs" ADD CONSTRAINT "student_life_clubs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."student_life"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "student_life_accommodation" ADD CONSTRAINT "student_life_accommodation_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."student_life"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "student_life_support_services" ADD CONSTRAINT "student_life_support_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."student_life"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "student_life" ADD CONSTRAINT "student_life_campus_tour_video_webm_id_media_id_fk" FOREIGN KEY ("campus_tour_video_webm_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "student_life" ADD CONSTRAINT "student_life_campus_tour_video_mp4_id_media_id_fk" FOREIGN KEY ("campus_tour_video_mp4_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "student_life" ADD CONSTRAINT "student_life_campus_tour_poster_id_media_id_fk" FOREIGN KEY ("campus_tour_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "students_parents_student_portals" ADD CONSTRAINT "students_parents_student_portals_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_student_tasks" ADD CONSTRAINT "students_parents_student_tasks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_fee_steps" ADD CONSTRAINT "students_parents_fee_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_student_support" ADD CONSTRAINT "students_parents_student_support_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_parent_reasons" ADD CONSTRAINT "students_parents_parent_reasons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_parents_parent_faqs" ADD CONSTRAINT "students_parents_parent_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_parents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "library_hours" ADD CONSTRAINT "library_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."library"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "library_services" ADD CONSTRAINT "library_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."library"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "library" ADD CONSTRAINT "library_librarian_person_id_people_id_fk" FOREIGN KEY ("librarian_person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "research_page_research_areas" ADD CONSTRAINT "research_page_research_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."research_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "research_page_research_support" ADD CONSTRAINT "research_page_research_support_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."research_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "research_page" ADD CONSTRAINT "research_page_director_person_id_people_id_fk" FOREIGN KEY ("director_person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "postgraduate_programmes" ADD CONSTRAINT "postgraduate_programmes_school_id_schools_id_fk" FOREIGN KEY ("school_id") REFERENCES "public"."schools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "postgraduate_programmes" ADD CONSTRAINT "postgraduate_programmes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."postgraduate"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "postgraduate" ADD CONSTRAINT "postgraduate_director_person_id_people_id_fk" FOREIGN KEY ("director_person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "alumni_page_benefits" ADD CONSTRAINT "alumni_page_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."alumni_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "alumni_page_spotlight" ADD CONSTRAINT "alumni_page_spotlight_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."alumni_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "outcomes_press_outcome_stats" ADD CONSTRAINT "outcomes_press_outcome_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."outcomes_press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "outcomes_press_destinations" ADD CONSTRAINT "outcomes_press_destinations_school_id_schools_id_fk" FOREIGN KEY ("school_id") REFERENCES "public"."schools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "outcomes_press_destinations" ADD CONSTRAINT "outcomes_press_destinations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."outcomes_press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "outcomes_press_brand_assets" ADD CONSTRAINT "outcomes_press_brand_assets_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "outcomes_press_brand_assets" ADD CONSTRAINT "outcomes_press_brand_assets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."outcomes_press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "outcomes_press_brand_colours" ADD CONSTRAINT "outcomes_press_brand_colours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."outcomes_press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "outcomes_press" ADD CONSTRAINT "outcomes_press_press_contact_person_id_people_id_fk" FOREIGN KEY ("press_contact_person_id") REFERENCES "public"."people"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "outcomes_press_texts" ADD CONSTRAINT "outcomes_press_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."outcomes_press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "academic_calendar_terms_items" ADD CONSTRAINT "academic_calendar_terms_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."academic_calendar_terms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "academic_calendar_terms" ADD CONSTRAINT "academic_calendar_terms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."academic_calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_portals" ADD CONSTRAINT "site_settings_portals_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_main_nav_columns_links" ADD CONSTRAINT "navigation_main_nav_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_main_nav_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_main_nav_columns" ADD CONSTRAINT "navigation_main_nav_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_main_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_main_nav" ADD CONSTRAINT "navigation_main_nav_feature_image_id_media_id_fk" FOREIGN KEY ("feature_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_main_nav" ADD CONSTRAINT "navigation_main_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_audience_links" ADD CONSTRAINT "navigation_audience_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_nav_links" ADD CONSTRAINT "navigation_footer_nav_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_nav" ADD CONSTRAINT "navigation_footer_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "news_highlights_order_idx" ON "news_highlights" USING btree ("_order");
  CREATE INDEX "news_highlights_parent_id_idx" ON "news_highlights" USING btree ("_parent_id");
  CREATE INDEX "news_gallery_order_idx" ON "news_gallery" USING btree ("_order");
  CREATE INDEX "news_gallery_parent_id_idx" ON "news_gallery" USING btree ("_parent_id");
  CREATE INDEX "news_gallery_image_idx" ON "news_gallery" USING btree ("image_id");
  CREATE INDEX "news_image_idx" ON "news" USING btree ("image_id");
  CREATE INDEX "news_date_idx" ON "news" USING btree ("date");
  CREATE INDEX "news_category_idx" ON "news" USING btree ("category");
  CREATE UNIQUE INDEX "news_slug_idx" ON "news" USING btree ("slug");
  CREATE INDEX "news_updated_at_idx" ON "news" USING btree ("updated_at");
  CREATE INDEX "news_created_at_idx" ON "news" USING btree ("created_at");
  CREATE INDEX "news__status_idx" ON "news" USING btree ("_status");
  CREATE INDEX "_news_v_version_highlights_order_idx" ON "_news_v_version_highlights" USING btree ("_order");
  CREATE INDEX "_news_v_version_highlights_parent_id_idx" ON "_news_v_version_highlights" USING btree ("_parent_id");
  CREATE INDEX "_news_v_version_gallery_order_idx" ON "_news_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_news_v_version_gallery_parent_id_idx" ON "_news_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_news_v_version_gallery_image_idx" ON "_news_v_version_gallery" USING btree ("image_id");
  CREATE INDEX "_news_v_parent_idx" ON "_news_v" USING btree ("parent_id");
  CREATE INDEX "_news_v_version_version_image_idx" ON "_news_v" USING btree ("version_image_id");
  CREATE INDEX "_news_v_version_version_date_idx" ON "_news_v" USING btree ("version_date");
  CREATE INDEX "_news_v_version_version_category_idx" ON "_news_v" USING btree ("version_category");
  CREATE INDEX "_news_v_version_version_slug_idx" ON "_news_v" USING btree ("version_slug");
  CREATE INDEX "_news_v_version_version_updated_at_idx" ON "_news_v" USING btree ("version_updated_at");
  CREATE INDEX "_news_v_version_version_created_at_idx" ON "_news_v" USING btree ("version_created_at");
  CREATE INDEX "_news_v_version_version__status_idx" ON "_news_v" USING btree ("version__status");
  CREATE INDEX "_news_v_created_at_idx" ON "_news_v" USING btree ("created_at");
  CREATE INDEX "_news_v_updated_at_idx" ON "_news_v" USING btree ("updated_at");
  CREATE INDEX "_news_v_latest_idx" ON "_news_v" USING btree ("latest");
  CREATE INDEX "events_image_idx" ON "events" USING btree ("image_id");
  CREATE INDEX "events_date_idx" ON "events" USING btree ("date");
  CREATE UNIQUE INDEX "events_slug_idx" ON "events" USING btree ("slug");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_image_idx" ON "_events_v" USING btree ("version_image_id");
  CREATE INDEX "_events_v_version_version_date_idx" ON "_events_v" USING btree ("version_date");
  CREATE INDEX "_events_v_version_version_slug_idx" ON "_events_v" USING btree ("version_slug");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "newsletters_file_idx" ON "newsletters" USING btree ("file_id");
  CREATE INDEX "newsletters_updated_at_idx" ON "newsletters" USING btree ("updated_at");
  CREATE INDEX "newsletters_created_at_idx" ON "newsletters" USING btree ("created_at");
  CREATE INDEX "schools_highlights_order_idx" ON "schools_highlights" USING btree ("_order");
  CREATE INDEX "schools_highlights_parent_id_idx" ON "schools_highlights" USING btree ("_parent_id");
  CREATE INDEX "schools_departments_order_idx" ON "schools_departments" USING btree ("_order");
  CREATE INDEX "schools_departments_parent_id_idx" ON "schools_departments" USING btree ("_parent_id");
  CREATE INDEX "schools_departments_head_idx" ON "schools_departments" USING btree ("head_id");
  CREATE INDEX "schools_staff_order_idx" ON "schools_staff" USING btree ("_order");
  CREATE INDEX "schools_staff_parent_id_idx" ON "schools_staff" USING btree ("_parent_id");
  CREATE INDEX "schools_staff_person_idx" ON "schools_staff" USING btree ("person_id");
  CREATE INDEX "schools_image_idx" ON "schools" USING btree ("image_id");
  CREATE INDEX "schools_dean_dean_person_idx" ON "schools" USING btree ("dean_person_id");
  CREATE UNIQUE INDEX "schools_slug_idx" ON "schools" USING btree ("slug");
  CREATE INDEX "schools_updated_at_idx" ON "schools" USING btree ("updated_at");
  CREATE INDEX "schools_created_at_idx" ON "schools" USING btree ("created_at");
  CREATE INDEX "programmes_subjects_order_idx" ON "programmes_subjects" USING btree ("_order");
  CREATE INDEX "programmes_subjects_parent_id_idx" ON "programmes_subjects" USING btree ("_parent_id");
  CREATE INDEX "programmes_structure_order_idx" ON "programmes_structure" USING btree ("_order");
  CREATE INDEX "programmes_structure_parent_id_idx" ON "programmes_structure" USING btree ("_parent_id");
  CREATE INDEX "programmes_school_idx" ON "programmes" USING btree ("school_id");
  CREATE UNIQUE INDEX "programmes_slug_idx" ON "programmes" USING btree ("slug");
  CREATE INDEX "programmes_updated_at_idx" ON "programmes" USING btree ("updated_at");
  CREATE INDEX "programmes_created_at_idx" ON "programmes" USING btree ("created_at");
  CREATE INDEX "programmes_texts_order_parent" ON "programmes_texts" USING btree ("order","parent_id");
  CREATE INDEX "publications_school_idx" ON "publications" USING btree ("school_id");
  CREATE INDEX "publications_updated_at_idx" ON "publications" USING btree ("updated_at");
  CREATE INDEX "publications_created_at_idx" ON "publications" USING btree ("created_at");
  CREATE INDEX "research_centres_school_idx" ON "research_centres" USING btree ("school_id");
  CREATE INDEX "research_centres_updated_at_idx" ON "research_centres" USING btree ("updated_at");
  CREATE INDEX "research_centres_created_at_idx" ON "research_centres" USING btree ("created_at");
  CREATE INDEX "research_centres_texts_order_parent" ON "research_centres_texts" USING btree ("order","parent_id");
  CREATE INDEX "research_projects_school_idx" ON "research_projects" USING btree ("school_id");
  CREATE INDEX "research_projects_news_idx" ON "research_projects" USING btree ("news_id");
  CREATE INDEX "research_projects_updated_at_idx" ON "research_projects" USING btree ("updated_at");
  CREATE INDEX "research_projects_created_at_idx" ON "research_projects" USING btree ("created_at");
  CREATE INDEX "people_photo_idx" ON "people" USING btree ("photo_id");
  CREATE INDEX "people_unit_idx" ON "people" USING btree ("unit");
  CREATE INDEX "people_school_idx" ON "people" USING btree ("school_id");
  CREATE UNIQUE INDEX "people_slug_idx" ON "people" USING btree ("slug");
  CREATE INDEX "people_updated_at_idx" ON "people" USING btree ("updated_at");
  CREATE INDEX "people_created_at_idx" ON "people" USING btree ("created_at");
  CREATE INDEX "stories_day_order_idx" ON "stories_day" USING btree ("_order");
  CREATE INDEX "stories_day_parent_id_idx" ON "stories_day" USING btree ("_parent_id");
  CREATE INDEX "stories_body_order_idx" ON "stories_body" USING btree ("_order");
  CREATE INDEX "stories_body_parent_id_idx" ON "stories_body" USING btree ("_parent_id");
  CREATE INDEX "stories_programme_idx" ON "stories" USING btree ("programme_id");
  CREATE INDEX "stories_image_idx" ON "stories" USING btree ("image_id");
  CREATE UNIQUE INDEX "stories_slug_idx" ON "stories" USING btree ("slug");
  CREATE INDEX "stories_updated_at_idx" ON "stories" USING btree ("updated_at");
  CREATE INDEX "stories_created_at_idx" ON "stories" USING btree ("created_at");
  CREATE INDEX "stories__status_idx" ON "stories" USING btree ("_status");
  CREATE INDEX "_stories_v_version_day_order_idx" ON "_stories_v_version_day" USING btree ("_order");
  CREATE INDEX "_stories_v_version_day_parent_id_idx" ON "_stories_v_version_day" USING btree ("_parent_id");
  CREATE INDEX "_stories_v_version_body_order_idx" ON "_stories_v_version_body" USING btree ("_order");
  CREATE INDEX "_stories_v_version_body_parent_id_idx" ON "_stories_v_version_body" USING btree ("_parent_id");
  CREATE INDEX "_stories_v_parent_idx" ON "_stories_v" USING btree ("parent_id");
  CREATE INDEX "_stories_v_version_version_programme_idx" ON "_stories_v" USING btree ("version_programme_id");
  CREATE INDEX "_stories_v_version_version_image_idx" ON "_stories_v" USING btree ("version_image_id");
  CREATE INDEX "_stories_v_version_version_slug_idx" ON "_stories_v" USING btree ("version_slug");
  CREATE INDEX "_stories_v_version_version_updated_at_idx" ON "_stories_v" USING btree ("version_updated_at");
  CREATE INDEX "_stories_v_version_version_created_at_idx" ON "_stories_v" USING btree ("version_created_at");
  CREATE INDEX "_stories_v_version_version__status_idx" ON "_stories_v" USING btree ("version__status");
  CREATE INDEX "_stories_v_created_at_idx" ON "_stories_v" USING btree ("created_at");
  CREATE INDEX "_stories_v_updated_at_idx" ON "_stories_v" USING btree ("updated_at");
  CREATE INDEX "_stories_v_latest_idx" ON "_stories_v" USING btree ("latest");
  CREATE INDEX "scholarships_criteria_order_idx" ON "scholarships_criteria" USING btree ("_order");
  CREATE INDEX "scholarships_criteria_parent_id_idx" ON "scholarships_criteria" USING btree ("_parent_id");
  CREATE INDEX "scholarships_updated_at_idx" ON "scholarships" USING btree ("updated_at");
  CREATE INDEX "scholarships_created_at_idx" ON "scholarships" USING btree ("created_at");
  CREATE INDEX "vacancies_requirements_order_idx" ON "vacancies_requirements" USING btree ("_order");
  CREATE INDEX "vacancies_requirements_parent_id_idx" ON "vacancies_requirements" USING btree ("_parent_id");
  CREATE INDEX "vacancies_pdf_idx" ON "vacancies" USING btree ("pdf_id");
  CREATE UNIQUE INDEX "vacancies_slug_idx" ON "vacancies" USING btree ("slug");
  CREATE INDEX "vacancies_updated_at_idx" ON "vacancies" USING btree ("updated_at");
  CREATE INDEX "vacancies_created_at_idx" ON "vacancies" USING btree ("created_at");
  CREATE INDEX "vacancies__status_idx" ON "vacancies" USING btree ("_status");
  CREATE INDEX "_vacancies_v_version_requirements_order_idx" ON "_vacancies_v_version_requirements" USING btree ("_order");
  CREATE INDEX "_vacancies_v_version_requirements_parent_id_idx" ON "_vacancies_v_version_requirements" USING btree ("_parent_id");
  CREATE INDEX "_vacancies_v_parent_idx" ON "_vacancies_v" USING btree ("parent_id");
  CREATE INDEX "_vacancies_v_version_version_pdf_idx" ON "_vacancies_v" USING btree ("version_pdf_id");
  CREATE INDEX "_vacancies_v_version_version_slug_idx" ON "_vacancies_v" USING btree ("version_slug");
  CREATE INDEX "_vacancies_v_version_version_updated_at_idx" ON "_vacancies_v" USING btree ("version_updated_at");
  CREATE INDEX "_vacancies_v_version_version_created_at_idx" ON "_vacancies_v" USING btree ("version_created_at");
  CREATE INDEX "_vacancies_v_version_version__status_idx" ON "_vacancies_v" USING btree ("version__status");
  CREATE INDEX "_vacancies_v_created_at_idx" ON "_vacancies_v" USING btree ("created_at");
  CREATE INDEX "_vacancies_v_updated_at_idx" ON "_vacancies_v" USING btree ("updated_at");
  CREATE INDEX "_vacancies_v_latest_idx" ON "_vacancies_v" USING btree ("latest");
  CREATE INDEX "gallery_image_idx" ON "gallery" USING btree ("image_id");
  CREATE INDEX "gallery_album_idx" ON "gallery" USING btree ("album");
  CREATE INDEX "gallery_updated_at_idx" ON "gallery" USING btree ("updated_at");
  CREATE INDEX "gallery_created_at_idx" ON "gallery" USING btree ("created_at");
  CREATE INDEX "partners_logo_idx" ON "partners" USING btree ("logo_id");
  CREATE INDEX "partners_updated_at_idx" ON "partners" USING btree ("updated_at");
  CREATE INDEX "partners_created_at_idx" ON "partners" USING btree ("created_at");
  CREATE INDEX "tour_stops_image_idx" ON "tour_stops" USING btree ("image_id");
  CREATE UNIQUE INDEX "tour_stops_slug_idx" ON "tour_stops" USING btree ("slug");
  CREATE INDEX "tour_stops_updated_at_idx" ON "tour_stops" USING btree ("updated_at");
  CREATE INDEX "tour_stops_created_at_idx" ON "tour_stops" USING btree ("created_at");
  CREATE INDEX "tour_stops_texts_order_parent" ON "tour_stops_texts" USING btree ("order","parent_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_news_id_idx" ON "payload_locked_documents_rels" USING btree ("news_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_newsletters_id_idx" ON "payload_locked_documents_rels" USING btree ("newsletters_id");
  CREATE INDEX "payload_locked_documents_rels_schools_id_idx" ON "payload_locked_documents_rels" USING btree ("schools_id");
  CREATE INDEX "payload_locked_documents_rels_programmes_id_idx" ON "payload_locked_documents_rels" USING btree ("programmes_id");
  CREATE INDEX "payload_locked_documents_rels_publications_id_idx" ON "payload_locked_documents_rels" USING btree ("publications_id");
  CREATE INDEX "payload_locked_documents_rels_research_centres_id_idx" ON "payload_locked_documents_rels" USING btree ("research_centres_id");
  CREATE INDEX "payload_locked_documents_rels_research_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("research_projects_id");
  CREATE INDEX "payload_locked_documents_rels_people_id_idx" ON "payload_locked_documents_rels" USING btree ("people_id");
  CREATE INDEX "payload_locked_documents_rels_stories_id_idx" ON "payload_locked_documents_rels" USING btree ("stories_id");
  CREATE INDEX "payload_locked_documents_rels_scholarships_id_idx" ON "payload_locked_documents_rels" USING btree ("scholarships_id");
  CREATE INDEX "payload_locked_documents_rels_vacancies_id_idx" ON "payload_locked_documents_rels" USING btree ("vacancies_id");
  CREATE INDEX "payload_locked_documents_rels_gallery_id_idx" ON "payload_locked_documents_rels" USING btree ("gallery_id");
  CREATE INDEX "payload_locked_documents_rels_partners_id_idx" ON "payload_locked_documents_rels" USING btree ("partners_id");
  CREATE INDEX "payload_locked_documents_rels_tour_stops_id_idx" ON "payload_locked_documents_rels" USING btree ("tour_stops_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "homepage_proof_points_order_idx" ON "homepage_proof_points" USING btree ("_order");
  CREATE INDEX "homepage_proof_points_parent_id_idx" ON "homepage_proof_points" USING btree ("_parent_id");
  CREATE INDEX "homepage_research_pillars_order_idx" ON "homepage_research_pillars" USING btree ("_order");
  CREATE INDEX "homepage_research_pillars_parent_id_idx" ON "homepage_research_pillars" USING btree ("_parent_id");
  CREATE INDEX "homepage_research_pillars_image_idx" ON "homepage_research_pillars" USING btree ("image_id");
  CREATE INDEX "homepage_rels_order_idx" ON "homepage_rels" USING btree ("order");
  CREATE INDEX "homepage_rels_parent_idx" ON "homepage_rels" USING btree ("parent_id");
  CREATE INDEX "homepage_rels_path_idx" ON "homepage_rels" USING btree ("path");
  CREATE INDEX "homepage_rels_news_id_idx" ON "homepage_rels" USING btree ("news_id");
  CREATE INDEX "about_university_core_values_order_idx" ON "about_university_core_values" USING btree ("_order");
  CREATE INDEX "about_university_core_values_parent_id_idx" ON "about_university_core_values" USING btree ("_parent_id");
  CREATE INDEX "about_university_why_kcu_order_idx" ON "about_university_why_kcu" USING btree ("_order");
  CREATE INDEX "about_university_why_kcu_parent_id_idx" ON "about_university_why_kcu" USING btree ("_parent_id");
  CREATE INDEX "about_university_stats_order_idx" ON "about_university_stats" USING btree ("_order");
  CREATE INDEX "about_university_stats_parent_id_idx" ON "about_university_stats" USING btree ("_parent_id");
  CREATE INDEX "about_university_fact_sheet_order_idx" ON "about_university_fact_sheet" USING btree ("_order");
  CREATE INDEX "about_university_fact_sheet_parent_id_idx" ON "about_university_fact_sheet" USING btree ("_parent_id");
  CREATE INDEX "about_university_history_order_idx" ON "about_university_history" USING btree ("_order");
  CREATE INDEX "about_university_history_parent_id_idx" ON "about_university_history" USING btree ("_parent_id");
  CREATE INDEX "about_university_accreditations_order_idx" ON "about_university_accreditations" USING btree ("_order");
  CREATE INDEX "about_university_accreditations_parent_id_idx" ON "about_university_accreditations" USING btree ("_parent_id");
  CREATE INDEX "about_university_recognition_order_idx" ON "about_university_recognition" USING btree ("_order");
  CREATE INDEX "about_university_recognition_parent_id_idx" ON "about_university_recognition" USING btree ("_parent_id");
  CREATE INDEX "about_university_latest_graduation_latest_graduation_sto_idx" ON "about_university" USING btree ("latest_graduation_story_id");
  CREATE INDEX "about_university_texts_order_parent" ON "about_university_texts" USING btree ("order","parent_id");
  CREATE INDEX "about_university_rels_order_idx" ON "about_university_rels" USING btree ("order");
  CREATE INDEX "about_university_rels_parent_idx" ON "about_university_rels" USING btree ("parent_id");
  CREATE INDEX "about_university_rels_path_idx" ON "about_university_rels" USING btree ("path");
  CREATE INDEX "about_university_rels_news_id_idx" ON "about_university_rels" USING btree ("news_id");
  CREATE INDEX "leadership_strategic_priorities_order_idx" ON "leadership_strategic_priorities" USING btree ("_order");
  CREATE INDEX "leadership_strategic_priorities_parent_id_idx" ON "leadership_strategic_priorities" USING btree ("_parent_id");
  CREATE INDEX "leadership_management_order_idx" ON "leadership_management" USING btree ("_order");
  CREATE INDEX "leadership_management_parent_id_idx" ON "leadership_management" USING btree ("_parent_id");
  CREATE INDEX "leadership_management_person_idx" ON "leadership_management" USING btree ("person_id");
  CREATE INDEX "leadership_trustees_order_idx" ON "leadership_trustees" USING btree ("_order");
  CREATE INDEX "leadership_trustees_parent_id_idx" ON "leadership_trustees" USING btree ("_parent_id");
  CREATE INDEX "leadership_trustees_person_idx" ON "leadership_trustees" USING btree ("person_id");
  CREATE INDEX "leadership_council_order_idx" ON "leadership_council" USING btree ("_order");
  CREATE INDEX "leadership_council_parent_id_idx" ON "leadership_council" USING btree ("_parent_id");
  CREATE INDEX "leadership_council_person_idx" ON "leadership_council" USING btree ("person_id");
  CREATE INDEX "leadership_guild_leaders_order_idx" ON "leadership_guild_leaders" USING btree ("_order");
  CREATE INDEX "leadership_guild_leaders_parent_id_idx" ON "leadership_guild_leaders" USING btree ("_parent_id");
  CREATE INDEX "leadership_guild_leaders_person_idx" ON "leadership_guild_leaders" USING btree ("person_id");
  CREATE INDEX "leadership_guild_cabinet_order_idx" ON "leadership_guild_cabinet" USING btree ("_order");
  CREATE INDEX "leadership_guild_cabinet_parent_id_idx" ON "leadership_guild_cabinet" USING btree ("_parent_id");
  CREATE INDEX "leadership_guild_cabinet_person_idx" ON "leadership_guild_cabinet" USING btree ("person_id");
  CREATE INDEX "leadership_qa_team_order_idx" ON "leadership_qa_team" USING btree ("_order");
  CREATE INDEX "leadership_qa_team_parent_id_idx" ON "leadership_qa_team" USING btree ("_parent_id");
  CREATE INDEX "leadership_qa_team_person_idx" ON "leadership_qa_team" USING btree ("person_id");
  CREATE INDEX "leadership_vice_chancellor_vice_chancellor_person_idx" ON "leadership" USING btree ("vice_chancellor_person_id");
  CREATE INDEX "admissions_intakes_order_idx" ON "admissions_intakes" USING btree ("_order");
  CREATE INDEX "admissions_intakes_parent_id_idx" ON "admissions_intakes" USING btree ("_parent_id");
  CREATE INDEX "admissions_application_steps_order_idx" ON "admissions_application_steps" USING btree ("_order");
  CREATE INDEX "admissions_application_steps_parent_id_idx" ON "admissions_application_steps" USING btree ("_parent_id");
  CREATE INDEX "admissions_join_steps_order_idx" ON "admissions_join_steps" USING btree ("_order");
  CREATE INDEX "admissions_join_steps_parent_id_idx" ON "admissions_join_steps" USING btree ("_parent_id");
  CREATE INDEX "admissions_required_documents_order_idx" ON "admissions_required_documents" USING btree ("_order");
  CREATE INDEX "admissions_required_documents_parent_id_idx" ON "admissions_required_documents" USING btree ("_parent_id");
  CREATE INDEX "admissions_entry_requirements_degree_order_idx" ON "admissions_entry_requirements_degree" USING btree ("_order");
  CREATE INDEX "admissions_entry_requirements_degree_parent_id_idx" ON "admissions_entry_requirements_degree" USING btree ("_parent_id");
  CREATE INDEX "admissions_entry_requirements_diploma_order_idx" ON "admissions_entry_requirements_diploma" USING btree ("_order");
  CREATE INDEX "admissions_entry_requirements_diploma_parent_id_idx" ON "admissions_entry_requirements_diploma" USING btree ("_parent_id");
  CREATE INDEX "admissions_entry_requirements_hec_order_idx" ON "admissions_entry_requirements_hec" USING btree ("_order");
  CREATE INDEX "admissions_entry_requirements_hec_parent_id_idx" ON "admissions_entry_requirements_hec" USING btree ("_parent_id");
  CREATE INDEX "admissions_entry_requirements_certificate_order_idx" ON "admissions_entry_requirements_certificate" USING btree ("_order");
  CREATE INDEX "admissions_entry_requirements_certificate_parent_id_idx" ON "admissions_entry_requirements_certificate" USING btree ("_parent_id");
  CREATE INDEX "admissions_funding_order_idx" ON "admissions_funding" USING btree ("_order");
  CREATE INDEX "admissions_funding_parent_id_idx" ON "admissions_funding" USING btree ("_parent_id");
  CREATE INDEX "admissions_faqs_order_idx" ON "admissions_faqs" USING btree ("_order");
  CREATE INDEX "admissions_faqs_parent_id_idx" ON "admissions_faqs" USING btree ("_parent_id");
  CREATE INDEX "intake_campaign_featured_order_idx" ON "intake_campaign_featured" USING btree ("_order");
  CREATE INDEX "intake_campaign_featured_parent_id_idx" ON "intake_campaign_featured" USING btree ("_parent_id");
  CREATE INDEX "intake_campaign_featured_programme_idx" ON "intake_campaign_featured" USING btree ("programme_id");
  CREATE INDEX "intake_campaign_featured_image_idx" ON "intake_campaign_featured" USING btree ("image_id");
  CREATE INDEX "intake_campaign_flyers_order_idx" ON "intake_campaign_flyers" USING btree ("_order");
  CREATE INDEX "intake_campaign_flyers_parent_id_idx" ON "intake_campaign_flyers" USING btree ("_parent_id");
  CREATE INDEX "intake_campaign_flyers_file_idx" ON "intake_campaign_flyers" USING btree ("file_id");
  CREATE INDEX "student_life_clubs_order_idx" ON "student_life_clubs" USING btree ("_order");
  CREATE INDEX "student_life_clubs_parent_id_idx" ON "student_life_clubs" USING btree ("_parent_id");
  CREATE INDEX "student_life_accommodation_order_idx" ON "student_life_accommodation" USING btree ("_order");
  CREATE INDEX "student_life_accommodation_parent_id_idx" ON "student_life_accommodation" USING btree ("_parent_id");
  CREATE INDEX "student_life_support_services_order_idx" ON "student_life_support_services" USING btree ("_order");
  CREATE INDEX "student_life_support_services_parent_id_idx" ON "student_life_support_services" USING btree ("_parent_id");
  CREATE INDEX "student_life_campus_tour_campus_tour_video_webm_idx" ON "student_life" USING btree ("campus_tour_video_webm_id");
  CREATE INDEX "student_life_campus_tour_campus_tour_video_mp4_idx" ON "student_life" USING btree ("campus_tour_video_mp4_id");
  CREATE INDEX "student_life_campus_tour_campus_tour_poster_idx" ON "student_life" USING btree ("campus_tour_poster_id");
  CREATE INDEX "students_parents_student_portals_order_idx" ON "students_parents_student_portals" USING btree ("_order");
  CREATE INDEX "students_parents_student_portals_parent_id_idx" ON "students_parents_student_portals" USING btree ("_parent_id");
  CREATE INDEX "students_parents_student_tasks_order_idx" ON "students_parents_student_tasks" USING btree ("_order");
  CREATE INDEX "students_parents_student_tasks_parent_id_idx" ON "students_parents_student_tasks" USING btree ("_parent_id");
  CREATE INDEX "students_parents_fee_steps_order_idx" ON "students_parents_fee_steps" USING btree ("_order");
  CREATE INDEX "students_parents_fee_steps_parent_id_idx" ON "students_parents_fee_steps" USING btree ("_parent_id");
  CREATE INDEX "students_parents_student_support_order_idx" ON "students_parents_student_support" USING btree ("_order");
  CREATE INDEX "students_parents_student_support_parent_id_idx" ON "students_parents_student_support" USING btree ("_parent_id");
  CREATE INDEX "students_parents_parent_reasons_order_idx" ON "students_parents_parent_reasons" USING btree ("_order");
  CREATE INDEX "students_parents_parent_reasons_parent_id_idx" ON "students_parents_parent_reasons" USING btree ("_parent_id");
  CREATE INDEX "students_parents_parent_faqs_order_idx" ON "students_parents_parent_faqs" USING btree ("_order");
  CREATE INDEX "students_parents_parent_faqs_parent_id_idx" ON "students_parents_parent_faqs" USING btree ("_parent_id");
  CREATE INDEX "library_hours_order_idx" ON "library_hours" USING btree ("_order");
  CREATE INDEX "library_hours_parent_id_idx" ON "library_hours" USING btree ("_parent_id");
  CREATE INDEX "library_services_order_idx" ON "library_services" USING btree ("_order");
  CREATE INDEX "library_services_parent_id_idx" ON "library_services" USING btree ("_parent_id");
  CREATE INDEX "library_librarian_librarian_person_idx" ON "library" USING btree ("librarian_person_id");
  CREATE INDEX "research_page_research_areas_order_idx" ON "research_page_research_areas" USING btree ("_order");
  CREATE INDEX "research_page_research_areas_parent_id_idx" ON "research_page_research_areas" USING btree ("_parent_id");
  CREATE INDEX "research_page_research_support_order_idx" ON "research_page_research_support" USING btree ("_order");
  CREATE INDEX "research_page_research_support_parent_id_idx" ON "research_page_research_support" USING btree ("_parent_id");
  CREATE INDEX "research_page_director_director_person_idx" ON "research_page" USING btree ("director_person_id");
  CREATE INDEX "postgraduate_programmes_order_idx" ON "postgraduate_programmes" USING btree ("_order");
  CREATE INDEX "postgraduate_programmes_parent_id_idx" ON "postgraduate_programmes" USING btree ("_parent_id");
  CREATE INDEX "postgraduate_programmes_school_idx" ON "postgraduate_programmes" USING btree ("school_id");
  CREATE INDEX "postgraduate_director_director_person_idx" ON "postgraduate" USING btree ("director_person_id");
  CREATE INDEX "alumni_page_benefits_order_idx" ON "alumni_page_benefits" USING btree ("_order");
  CREATE INDEX "alumni_page_benefits_parent_id_idx" ON "alumni_page_benefits" USING btree ("_parent_id");
  CREATE INDEX "alumni_page_spotlight_order_idx" ON "alumni_page_spotlight" USING btree ("_order");
  CREATE INDEX "alumni_page_spotlight_parent_id_idx" ON "alumni_page_spotlight" USING btree ("_parent_id");
  CREATE INDEX "outcomes_press_outcome_stats_order_idx" ON "outcomes_press_outcome_stats" USING btree ("_order");
  CREATE INDEX "outcomes_press_outcome_stats_parent_id_idx" ON "outcomes_press_outcome_stats" USING btree ("_parent_id");
  CREATE INDEX "outcomes_press_destinations_order_idx" ON "outcomes_press_destinations" USING btree ("_order");
  CREATE INDEX "outcomes_press_destinations_parent_id_idx" ON "outcomes_press_destinations" USING btree ("_parent_id");
  CREATE INDEX "outcomes_press_destinations_school_idx" ON "outcomes_press_destinations" USING btree ("school_id");
  CREATE INDEX "outcomes_press_brand_assets_order_idx" ON "outcomes_press_brand_assets" USING btree ("_order");
  CREATE INDEX "outcomes_press_brand_assets_parent_id_idx" ON "outcomes_press_brand_assets" USING btree ("_parent_id");
  CREATE INDEX "outcomes_press_brand_assets_file_idx" ON "outcomes_press_brand_assets" USING btree ("file_id");
  CREATE INDEX "outcomes_press_brand_colours_order_idx" ON "outcomes_press_brand_colours" USING btree ("_order");
  CREATE INDEX "outcomes_press_brand_colours_parent_id_idx" ON "outcomes_press_brand_colours" USING btree ("_parent_id");
  CREATE INDEX "outcomes_press_press_contact_press_contact_person_idx" ON "outcomes_press" USING btree ("press_contact_person_id");
  CREATE INDEX "outcomes_press_texts_order_parent" ON "outcomes_press_texts" USING btree ("order","parent_id");
  CREATE INDEX "academic_calendar_terms_items_order_idx" ON "academic_calendar_terms_items" USING btree ("_order");
  CREATE INDEX "academic_calendar_terms_items_parent_id_idx" ON "academic_calendar_terms_items" USING btree ("_parent_id");
  CREATE INDEX "academic_calendar_terms_order_idx" ON "academic_calendar_terms" USING btree ("_order");
  CREATE INDEX "academic_calendar_terms_parent_id_idx" ON "academic_calendar_terms" USING btree ("_parent_id");
  CREATE INDEX "site_settings_portals_order_idx" ON "site_settings_portals" USING btree ("_order");
  CREATE INDEX "site_settings_portals_parent_id_idx" ON "site_settings_portals" USING btree ("_parent_id");
  CREATE INDEX "navigation_main_nav_columns_links_order_idx" ON "navigation_main_nav_columns_links" USING btree ("_order");
  CREATE INDEX "navigation_main_nav_columns_links_parent_id_idx" ON "navigation_main_nav_columns_links" USING btree ("_parent_id");
  CREATE INDEX "navigation_main_nav_columns_order_idx" ON "navigation_main_nav_columns" USING btree ("_order");
  CREATE INDEX "navigation_main_nav_columns_parent_id_idx" ON "navigation_main_nav_columns" USING btree ("_parent_id");
  CREATE INDEX "navigation_main_nav_order_idx" ON "navigation_main_nav" USING btree ("_order");
  CREATE INDEX "navigation_main_nav_parent_id_idx" ON "navigation_main_nav" USING btree ("_parent_id");
  CREATE INDEX "navigation_main_nav_feature_feature_image_idx" ON "navigation_main_nav" USING btree ("feature_image_id");
  CREATE INDEX "navigation_audience_links_order_idx" ON "navigation_audience_links" USING btree ("_order");
  CREATE INDEX "navigation_audience_links_parent_id_idx" ON "navigation_audience_links" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_nav_links_order_idx" ON "navigation_footer_nav_links" USING btree ("_order");
  CREATE INDEX "navigation_footer_nav_links_parent_id_idx" ON "navigation_footer_nav_links" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_nav_order_idx" ON "navigation_footer_nav" USING btree ("_order");
  CREATE INDEX "navigation_footer_nav_parent_id_idx" ON "navigation_footer_nav" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "news_highlights" CASCADE;
  DROP TABLE "news_gallery" CASCADE;
  DROP TABLE "news" CASCADE;
  DROP TABLE "_news_v_version_highlights" CASCADE;
  DROP TABLE "_news_v_version_gallery" CASCADE;
  DROP TABLE "_news_v" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "newsletters" CASCADE;
  DROP TABLE "schools_highlights" CASCADE;
  DROP TABLE "schools_departments" CASCADE;
  DROP TABLE "schools_staff" CASCADE;
  DROP TABLE "schools" CASCADE;
  DROP TABLE "programmes_subjects" CASCADE;
  DROP TABLE "programmes_structure" CASCADE;
  DROP TABLE "programmes" CASCADE;
  DROP TABLE "programmes_texts" CASCADE;
  DROP TABLE "publications" CASCADE;
  DROP TABLE "research_centres" CASCADE;
  DROP TABLE "research_centres_texts" CASCADE;
  DROP TABLE "research_projects" CASCADE;
  DROP TABLE "people" CASCADE;
  DROP TABLE "stories_day" CASCADE;
  DROP TABLE "stories_body" CASCADE;
  DROP TABLE "stories" CASCADE;
  DROP TABLE "_stories_v_version_day" CASCADE;
  DROP TABLE "_stories_v_version_body" CASCADE;
  DROP TABLE "_stories_v" CASCADE;
  DROP TABLE "scholarships_criteria" CASCADE;
  DROP TABLE "scholarships" CASCADE;
  DROP TABLE "vacancies_requirements" CASCADE;
  DROP TABLE "vacancies" CASCADE;
  DROP TABLE "_vacancies_v_version_requirements" CASCADE;
  DROP TABLE "_vacancies_v" CASCADE;
  DROP TABLE "gallery" CASCADE;
  DROP TABLE "partners" CASCADE;
  DROP TABLE "tour_stops" CASCADE;
  DROP TABLE "tour_stops_texts" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "homepage_proof_points" CASCADE;
  DROP TABLE "homepage_research_pillars" CASCADE;
  DROP TABLE "homepage" CASCADE;
  DROP TABLE "homepage_rels" CASCADE;
  DROP TABLE "about_university_core_values" CASCADE;
  DROP TABLE "about_university_why_kcu" CASCADE;
  DROP TABLE "about_university_stats" CASCADE;
  DROP TABLE "about_university_fact_sheet" CASCADE;
  DROP TABLE "about_university_history" CASCADE;
  DROP TABLE "about_university_accreditations" CASCADE;
  DROP TABLE "about_university_recognition" CASCADE;
  DROP TABLE "about_university" CASCADE;
  DROP TABLE "about_university_texts" CASCADE;
  DROP TABLE "about_university_rels" CASCADE;
  DROP TABLE "leadership_strategic_priorities" CASCADE;
  DROP TABLE "leadership_management" CASCADE;
  DROP TABLE "leadership_trustees" CASCADE;
  DROP TABLE "leadership_council" CASCADE;
  DROP TABLE "leadership_guild_leaders" CASCADE;
  DROP TABLE "leadership_guild_cabinet" CASCADE;
  DROP TABLE "leadership_qa_team" CASCADE;
  DROP TABLE "leadership" CASCADE;
  DROP TABLE "admissions_intakes" CASCADE;
  DROP TABLE "admissions_application_steps" CASCADE;
  DROP TABLE "admissions_join_steps" CASCADE;
  DROP TABLE "admissions_required_documents" CASCADE;
  DROP TABLE "admissions_entry_requirements_degree" CASCADE;
  DROP TABLE "admissions_entry_requirements_diploma" CASCADE;
  DROP TABLE "admissions_entry_requirements_hec" CASCADE;
  DROP TABLE "admissions_entry_requirements_certificate" CASCADE;
  DROP TABLE "admissions_funding" CASCADE;
  DROP TABLE "admissions_faqs" CASCADE;
  DROP TABLE "admissions" CASCADE;
  DROP TABLE "intake_campaign_featured" CASCADE;
  DROP TABLE "intake_campaign_flyers" CASCADE;
  DROP TABLE "intake_campaign" CASCADE;
  DROP TABLE "student_life_clubs" CASCADE;
  DROP TABLE "student_life_accommodation" CASCADE;
  DROP TABLE "student_life_support_services" CASCADE;
  DROP TABLE "student_life" CASCADE;
  DROP TABLE "students_parents_student_portals" CASCADE;
  DROP TABLE "students_parents_student_tasks" CASCADE;
  DROP TABLE "students_parents_fee_steps" CASCADE;
  DROP TABLE "students_parents_student_support" CASCADE;
  DROP TABLE "students_parents_parent_reasons" CASCADE;
  DROP TABLE "students_parents_parent_faqs" CASCADE;
  DROP TABLE "students_parents" CASCADE;
  DROP TABLE "library_hours" CASCADE;
  DROP TABLE "library_services" CASCADE;
  DROP TABLE "library" CASCADE;
  DROP TABLE "research_page_research_areas" CASCADE;
  DROP TABLE "research_page_research_support" CASCADE;
  DROP TABLE "research_page" CASCADE;
  DROP TABLE "postgraduate_programmes" CASCADE;
  DROP TABLE "postgraduate" CASCADE;
  DROP TABLE "alumni_page_benefits" CASCADE;
  DROP TABLE "alumni_page_spotlight" CASCADE;
  DROP TABLE "alumni_page" CASCADE;
  DROP TABLE "outcomes_press_outcome_stats" CASCADE;
  DROP TABLE "outcomes_press_destinations" CASCADE;
  DROP TABLE "outcomes_press_brand_assets" CASCADE;
  DROP TABLE "outcomes_press_brand_colours" CASCADE;
  DROP TABLE "outcomes_press" CASCADE;
  DROP TABLE "outcomes_press_texts" CASCADE;
  DROP TABLE "academic_calendar_terms_items" CASCADE;
  DROP TABLE "academic_calendar_terms" CASCADE;
  DROP TABLE "academic_calendar" CASCADE;
  DROP TABLE "site_settings_portals" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "navigation_main_nav_columns_links" CASCADE;
  DROP TABLE "navigation_main_nav_columns" CASCADE;
  DROP TABLE "navigation_main_nav" CASCADE;
  DROP TABLE "navigation_audience_links" CASCADE;
  DROP TABLE "navigation_footer_nav_links" CASCADE;
  DROP TABLE "navigation_footer_nav" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TYPE "public"."enum_news_category";
  DROP TYPE "public"."enum_news_status";
  DROP TYPE "public"."enum__news_v_version_category";
  DROP TYPE "public"."enum__news_v_version_status";
  DROP TYPE "public"."enum_events_category";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_category";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum_programmes_level";
  DROP TYPE "public"."enum_programmes_fees_per";
  DROP TYPE "public"."enum_publications_type";
  DROP TYPE "public"."enum_research_projects_status";
  DROP TYPE "public"."enum_people_unit";
  DROP TYPE "public"."enum_stories_status";
  DROP TYPE "public"."enum__stories_v_version_status";
  DROP TYPE "public"."enum_vacancies_type";
  DROP TYPE "public"."enum_vacancies_status";
  DROP TYPE "public"."enum__vacancies_v_version_type";
  DROP TYPE "public"."enum__vacancies_v_version_status";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_student_life_clubs_type";
  DROP TYPE "public"."enum_academic_calendar_terms_items_kind";`)
}
