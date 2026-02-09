import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260209033333 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "goods_receipt" drop constraint if exists "goods_receipt_type_check";`);

    this.addSql(`alter table if exists "goods_receipt" add constraint "goods_receipt_type_check" check("type" in ('purchase_order', 'return', 'adjustment', 'incoming', 'outgoing', 'goods_receipt'));`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "goods_receipt" drop constraint if exists "goods_receipt_type_check";`);

    this.addSql(`alter table if exists "goods_receipt" add constraint "goods_receipt_type_check" check("type" in ('purchase_order', 'return', 'adjustment', 'incoming', 'outgoing'));`);
  }

}
