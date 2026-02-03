import { Module } from "@medusajs/utils"
import CustomVariantsService from "./custom-variant.service"

export const CUSTOM_VARIANTS_MODULE = "custom_variants_module"

export default Module(CUSTOM_VARIANTS_MODULE, {
    service: CustomVariantsService,
})
