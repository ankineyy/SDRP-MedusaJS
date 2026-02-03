import { defineLink } from "@medusajs/framework/utils"
import UserModule from "@medusajs/medusa/user"
import VendorModule from "../modules/vendor"

export default defineLink(
    VendorModule.linkable.vendor,
    UserModule.linkable.user
)