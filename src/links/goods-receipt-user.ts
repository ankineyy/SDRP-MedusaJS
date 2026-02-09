// src/links/model-a-user.ts
import { defineLink } from "@medusajs/framework/utils";
import GoodsReceiptModule from "../modules/goods-receipt";
import UserModule from "@medusajs/medusa/user";

export default defineLink(
  {
    linkable: GoodsReceiptModule.linkable.goodsReceipt,
    field: "created_by",
  },
  UserModule.linkable.user,
  {
    readOnly: true,
  }
);