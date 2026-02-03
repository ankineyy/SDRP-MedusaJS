import { defineLink } from "@medusajs/framework/utils"
import VendorModule from "../modules/vendor"
import TypeModule from "@medusajs/medusa/product"

export default defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: TypeModule.linkable.productType.id,
        isList: true,
    }
)