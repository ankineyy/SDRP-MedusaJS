import { defineLink } from "@medusajs/framework/utils"
import VendorModule from "../modules/vendor"
import TagModule from "@medusajs/medusa/product"

export default defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: TagModule.linkable.productTag.id,
        isList: true,
    }
)