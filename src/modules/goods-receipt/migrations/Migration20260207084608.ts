import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260207084608 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "goods_receipt" ("id" text not null, "code" text not null, "title" text not null, "content" text null, "type" text check ("type" in ('purchase_order', 'return', 'adjustment', 'incoming', 'outgoing')) not null, "created_by" text not null, "vendor_id" text not null, "variant_id" text not null, "metadata" jsonb not null default '{}', "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "goods_receipt_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_goods_receipt_deleted_at" ON "goods_receipt" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "goods_receipt" cascade;`);
  }

}
