import { Module } from "@medusajs/utils"
import VariantCustomService from "./variant-custom.service"

export const VARIANT_CUSTOM_MODULE = "variant_custom_module"

export default Module(VARIANT_CUSTOM_MODULE, {
    service: VariantCustomService,
})
