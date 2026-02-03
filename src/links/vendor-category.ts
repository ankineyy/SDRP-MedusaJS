import { defineLink } from "@medusajs/framework/utils"
import VendorModule from "../modules/vendor"
import CategoryModule from "@medusajs/medusa/product"

export default defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: CategoryModule.linkable.productCategory.id,
        isList: true,
    }
)