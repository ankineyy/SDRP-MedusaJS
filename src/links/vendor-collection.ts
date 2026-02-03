// ví dụ: src/links/vendor-sales-channel.ts
import { defineLink } from "@medusajs/framework/utils"
import VendorModule from "../modules/vendor"
import CollectionModule from "@medusajs/medusa/product"

export default defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: CollectionModule.linkable.productCollection.id,
        isList: true,
    }
)