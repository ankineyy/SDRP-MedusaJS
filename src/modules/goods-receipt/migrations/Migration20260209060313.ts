import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260209060313 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "goods_receipt" add column if not exists "provider_id" text null, add column if not exists "summary" jsonb not null default '{}';`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "goods_receipt" drop column if exists "provider_id", drop column if exists "summary";`);
  }

}
