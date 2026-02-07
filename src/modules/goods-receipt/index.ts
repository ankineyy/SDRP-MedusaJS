import GoodsReceiptService from "./goods-receipt.service"
import { Module } from "@medusajs/framework/utils"
import loader from "./loaders"

export const GOODS_RECEIPT_MODULE = "goods_receipt_module"

export default Module(GOODS_RECEIPT_MODULE, {
    service: GoodsReceiptService,
    loaders: [loader],
})  