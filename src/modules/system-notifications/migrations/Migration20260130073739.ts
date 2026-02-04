import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260130073739 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "system_notifications" ("id" text not null, "title" text not null, "content" text not null, "type" text not null, "channel" text check ("channel" in ('pos', 'app')) not null, "is_read" boolean not null default false, "metadata" jsonb null, "product_variant_id" text null, "sales_channel_id" text null, "stock_location_id" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "system_notifications_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_system_notifications_deleted_at" ON "system_notifications" ("deleted_at") WHERE deleted_at IS NULL;`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_system_notifications_title_content" ON "system_notifications" ("title", "content") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "system_notifications" cascade;`);
  }

}
