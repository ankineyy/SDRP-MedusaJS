// src/modules/goods-receipt/migrations/Migration202602071200_add_vendor_id_to_goods_receipt.ts
import { Migration } from "@medusajs/framework/mikro-orm/migrations"

export class Migration202602071200 extends Migration {
  override async up(): Promise<void> {
    this.addSql(
      `alter table if exists "goods_receipt" add column if not exists "vendor_id" text not null;`
    )
  }

  override async down(): Promise<void> {
    this.addSql(
      `alter table if exists "goods_receipt" drop column if exists "vendor_id";`
    )
  }
}