import { Module } from "@medusajs/utils";
import ProductCustomService from "./product-custom.service";

export const PRODUCT_CUSTOM_MODULE = "product_custom_module";

export default Module(PRODUCT_CUSTOM_MODULE, {
    service: ProductCustomService,
});
