// src/modules/goods-receipt/models/goods-receipt.ts
import { model } from "@medusajs/framework/utils"
import { GoodsReceiptType } from "../../../enums/model.enum"

export const GoodsReceipt = model.define("goods_receipt", {
    id: model.id().primaryKey(),
    code: model.text(),
    title: model.text(),
    content: model.text().nullable(),
    type: model.enum(Object.values(GoodsReceiptType)),
    created_by: model.text(),
    vendor_id: model.text(),
    variant_id: model.text(),
    provider_id: model.text().nullable(),
    summary: model.json().default({}),
    metadata: model.json().default({}),
})

export default GoodsReceipt