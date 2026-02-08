// src/links/model-a-product-variant.ts
import { defineLink } from "@medusajs/framework/utils"
import GoodsReceiptModule from "../modules/goods-receipt"
import ProductModule from "@medusajs/medusa/product"

export default defineLink(
  { 
    linkable: GoodsReceiptModule.linkable.goodsReceipt,
    isList: true,
},
  ProductModule.linkable.productVariant
)