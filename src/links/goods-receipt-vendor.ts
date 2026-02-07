// src/links/model-a-product-variant.ts
import { defineLink } from "@medusajs/framework/utils"
import GoodsReceiptModule from "../modules/goods-receipt"
import VendorModule from "../modules/vendor"

export default defineLink(
    { 
        linkable: GoodsReceiptModule.linkable.goodsReceipt,
        isList: true,
    },
    VendorModule.linkable.vendor
)