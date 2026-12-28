import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_contact_requests_state" AS ENUM('new', 'contacted', 'done', 'rejected');
  CREATE TYPE "public"."enum_contact_requests_intent" AS ENUM('purchase', 'maintenance', 'consultation');
  CREATE TYPE "public"."enum_contact_requests_property_type" AS ENUM('villa', 'apartment', 'commercial', 'restaurant', 'office');
  CREATE TYPE "public"."enum_contact_requests_notification" AS ENUM('sent', 'failed', 'not_configured');
  CREATE TYPE "public"."enum_posts_kind" AS ENUM('article', 'guide');
  CREATE TYPE "public"."enum_posts_author" AS ENUM('founder', 'team');
  CREATE TYPE "public"."enum__posts_v_version_kind" AS ENUM('article', 'guide');
  CREATE TYPE "public"."enum__posts_v_version_author" AS ENUM('founder', 'team');
  CREATE TABLE "contact_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"state" "enum_contact_requests_state" DEFAULT 'new' NOT NULL,
  	"name" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"email" varchar,
  	"intent" "enum_contact_requests_intent" NOT NULL,
  	"property_type" "enum_contact_requests_property_type",
  	"city" varchar,
  	"notes" varchar,
  	"staff_notes" varchar,
  	"notification" "enum_contact_requests_notification" DEFAULT 'not_configured',
  	"locale" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  -- Customer details: closed to Supabase's public API roles. Payload connects as
  -- the table owner, which row level security does not restrict.
  ALTER TABLE "contact_requests" ENABLE ROW LEVEL SECURITY;
  ALTER TABLE "categories" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "users" ADD COLUMN "reset_password_requested_at" timestamp(3) with time zone;
  ALTER TABLE "categories_locales" ADD COLUMN "description" varchar;
  ALTER TABLE "testimonials" ADD COLUMN "verified" boolean DEFAULT false;
  ALTER TABLE "_testimonials_v" ADD COLUMN "version_verified" boolean DEFAULT false;
  ALTER TABLE "posts" ADD COLUMN "kind" "enum_posts_kind" DEFAULT 'article';
  ALTER TABLE "posts" ADD COLUMN "author" "enum_posts_author" DEFAULT 'founder';
  ALTER TABLE "posts" ADD COLUMN "date" timestamp(3) with time zone;
  ALTER TABLE "_posts_v" ADD COLUMN "version_kind" "enum__posts_v_version_kind" DEFAULT 'article';
  ALTER TABLE "_posts_v" ADD COLUMN "version_author" "enum__posts_v_version_author" DEFAULT 'founder';
  ALTER TABLE "_posts_v" ADD COLUMN "version_date" timestamp(3) with time zone;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "contact_requests_id" integer;
  ALTER TABLE "settings" ADD COLUMN "request_emails" varchar;
  CREATE INDEX "contact_requests_state_idx" ON "contact_requests" USING btree ("state");
  CREATE INDEX "contact_requests_phone_idx" ON "contact_requests" USING btree ("phone");
  CREATE INDEX "contact_requests_updated_at_idx" ON "contact_requests" USING btree ("updated_at");
  CREATE INDEX "contact_requests_created_at_idx" ON "contact_requests" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contact_requests_fk" FOREIGN KEY ("contact_requests_id") REFERENCES "public"."contact_requests"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "categories_locales_parent_id_idx" ON "categories_locales" USING btree ("_parent_id");
  CREATE INDEX "products_specs_locales_parent_id_idx" ON "products_specs_locales" USING btree ("_parent_id");
  CREATE INDEX "products_features_locales_parent_id_idx" ON "products_features_locales" USING btree ("_parent_id");
  CREATE INDEX "products_included_locales_parent_id_idx" ON "products_included_locales" USING btree ("_parent_id");
  CREATE INDEX "products_downloads_locales_parent_id_idx" ON "products_downloads_locales" USING btree ("_parent_id");
  CREATE INDEX "products_faqs_locales_parent_id_idx" ON "products_faqs_locales" USING btree ("_parent_id");
  CREATE INDEX "products_locales_parent_id_idx" ON "products_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_specs_locales_parent_id_idx" ON "_products_v_version_specs_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_features_locales_parent_id_idx" ON "_products_v_version_features_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_included_locales_parent_id_idx" ON "_products_v_version_included_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_downloads_locales_parent_id_idx" ON "_products_v_version_downloads_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_faqs_locales_parent_id_idx" ON "_products_v_version_faqs_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_locales_parent_id_idx" ON "_products_v_locales" USING btree ("_parent_id");
  CREATE INDEX "services_features_locales_parent_id_idx" ON "services_features_locales" USING btree ("_parent_id");
  CREATE INDEX "services_process_locales_parent_id_idx" ON "services_process_locales" USING btree ("_parent_id");
  CREATE INDEX "services_locales_parent_id_idx" ON "services_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_features_locales_parent_id_idx" ON "_services_v_version_features_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_process_locales_parent_id_idx" ON "_services_v_version_process_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_locales_parent_id_idx" ON "_services_v_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_scope_locales_parent_id_idx" ON "projects_scope_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_locales_parent_id_idx" ON "projects_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_scope_locales_parent_id_idx" ON "_projects_v_version_scope_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_locales_parent_id_idx" ON "_projects_v_locales" USING btree ("_parent_id");
  CREATE INDEX "testimonials_locales_parent_id_idx" ON "testimonials_locales" USING btree ("_parent_id");
  CREATE INDEX "_testimonials_v_locales_parent_id_idx" ON "_testimonials_v_locales" USING btree ("_parent_id");
  CREATE INDEX "faqs_locales_parent_id_idx" ON "faqs_locales" USING btree ("_parent_id");
  CREATE INDEX "_faqs_v_locales_parent_id_idx" ON "_faqs_v_locales" USING btree ("_parent_id");
  CREATE INDEX "banners_locales_parent_id_idx" ON "banners_locales" USING btree ("_parent_id");
  CREATE INDEX "_banners_v_locales_parent_id_idx" ON "_banners_v_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_tags_locales_parent_id_idx" ON "posts_tags_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_version_tags_locales_parent_id_idx" ON "_posts_v_version_tags_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "knowledge_entries_locales_parent_id_idx" ON "knowledge_entries_locales" USING btree ("_parent_id");
  CREATE INDEX "_knowledge_entries_v_locales_parent_id_idx" ON "_knowledge_entries_v_locales" USING btree ("_parent_id");
  CREATE INDEX "offers_locales_parent_id_idx" ON "offers_locales" USING btree ("_parent_id");
  CREATE INDEX "_offers_v_locales_parent_id_idx" ON "_offers_v_locales" USING btree ("_parent_id");
  CREATE INDEX "search_locales_parent_id_idx" ON "search_locales" USING btree ("_parent_id");
  CREATE INDEX "payload_locked_documents_rels_contact_requests_id_idx" ON "payload_locked_documents_rels" USING btree ("contact_requests_id");
  CREATE INDEX "settings_locales_parent_id_idx" ON "settings_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_why_pillars_locales_parent_id_idx" ON "homepage_why_pillars_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_solutions_items_bullets_locales_parent_id_idx" ON "homepage_solutions_items_bullets_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_solutions_items_locales_parent_id_idx" ON "homepage_solutions_items_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_process_steps_locales_parent_id_idx" ON "homepage_process_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_testimonials_items_locales_parent_id_idx" ON "homepage_testimonials_items_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_stats_items_locales_parent_id_idx" ON "homepage_stats_items_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_locales_parent_id_idx" ON "homepage_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "contact_requests" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "contact_requests" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_contact_requests_fk";
  
  DROP INDEX "media_locales_parent_id_idx";
  DROP INDEX "categories_locales_parent_id_idx";
  DROP INDEX "products_specs_locales_parent_id_idx";
  DROP INDEX "products_features_locales_parent_id_idx";
  DROP INDEX "products_included_locales_parent_id_idx";
  DROP INDEX "products_downloads_locales_parent_id_idx";
  DROP INDEX "products_faqs_locales_parent_id_idx";
  DROP INDEX "products_locales_parent_id_idx";
  DROP INDEX "_products_v_version_specs_locales_parent_id_idx";
  DROP INDEX "_products_v_version_features_locales_parent_id_idx";
  DROP INDEX "_products_v_version_included_locales_parent_id_idx";
  DROP INDEX "_products_v_version_downloads_locales_parent_id_idx";
  DROP INDEX "_products_v_version_faqs_locales_parent_id_idx";
  DROP INDEX "_products_v_locales_parent_id_idx";
  DROP INDEX "services_features_locales_parent_id_idx";
  DROP INDEX "services_process_locales_parent_id_idx";
  DROP INDEX "services_locales_parent_id_idx";
  DROP INDEX "_services_v_version_features_locales_parent_id_idx";
  DROP INDEX "_services_v_version_process_locales_parent_id_idx";
  DROP INDEX "_services_v_locales_parent_id_idx";
  DROP INDEX "projects_scope_locales_parent_id_idx";
  DROP INDEX "projects_locales_parent_id_idx";
  DROP INDEX "_projects_v_version_scope_locales_parent_id_idx";
  DROP INDEX "_projects_v_locales_parent_id_idx";
  DROP INDEX "testimonials_locales_parent_id_idx";
  DROP INDEX "_testimonials_v_locales_parent_id_idx";
  DROP INDEX "faqs_locales_parent_id_idx";
  DROP INDEX "_faqs_v_locales_parent_id_idx";
  DROP INDEX "banners_locales_parent_id_idx";
  DROP INDEX "_banners_v_locales_parent_id_idx";
  DROP INDEX "posts_tags_locales_parent_id_idx";
  DROP INDEX "posts_locales_parent_id_idx";
  DROP INDEX "_posts_v_version_tags_locales_parent_id_idx";
  DROP INDEX "_posts_v_locales_parent_id_idx";
  DROP INDEX "knowledge_entries_locales_parent_id_idx";
  DROP INDEX "_knowledge_entries_v_locales_parent_id_idx";
  DROP INDEX "offers_locales_parent_id_idx";
  DROP INDEX "_offers_v_locales_parent_id_idx";
  DROP INDEX "search_locales_parent_id_idx";
  DROP INDEX "payload_locked_documents_rels_contact_requests_id_idx";
  DROP INDEX "settings_locales_parent_id_idx";
  DROP INDEX "homepage_why_pillars_locales_parent_id_idx";
  DROP INDEX "homepage_solutions_items_bullets_locales_parent_id_idx";
  DROP INDEX "homepage_solutions_items_locales_parent_id_idx";
  DROP INDEX "homepage_process_steps_locales_parent_id_idx";
  DROP INDEX "homepage_testimonials_items_locales_parent_id_idx";
  DROP INDEX "homepage_stats_items_locales_parent_id_idx";
  DROP INDEX "homepage_locales_parent_id_idx";
  ALTER TABLE "categories" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "users" DROP COLUMN "reset_password_requested_at";
  ALTER TABLE "categories_locales" DROP COLUMN "description";
  ALTER TABLE "testimonials" DROP COLUMN "verified";
  ALTER TABLE "_testimonials_v" DROP COLUMN "version_verified";
  ALTER TABLE "posts" DROP COLUMN "kind";
  ALTER TABLE "posts" DROP COLUMN "author";
  ALTER TABLE "posts" DROP COLUMN "date";
  ALTER TABLE "_posts_v" DROP COLUMN "version_kind";
  ALTER TABLE "_posts_v" DROP COLUMN "version_author";
  ALTER TABLE "_posts_v" DROP COLUMN "version_date";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "contact_requests_id";
  ALTER TABLE "settings" DROP COLUMN "request_emails";
  DROP TYPE "public"."enum_contact_requests_state";
  DROP TYPE "public"."enum_contact_requests_intent";
  DROP TYPE "public"."enum_contact_requests_property_type";
  DROP TYPE "public"."enum_contact_requests_notification";
  DROP TYPE "public"."enum_posts_kind";
  DROP TYPE "public"."enum_posts_author";
  DROP TYPE "public"."enum__posts_v_version_kind";
  DROP TYPE "public"."enum__posts_v_version_author";`)
}
