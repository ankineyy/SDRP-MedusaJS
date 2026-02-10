import { Module } from "@medusajs/utils";
import PromotionCustomService from "./promotion-custom.service";

export const PROMOTION_CUSTOM_MODULE = "promotion_custom_module";

export default Module(PROMOTION_CUSTOM_MODULE, {
    service: PromotionCustomService,
});
