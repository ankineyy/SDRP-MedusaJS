import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import PromotionModule from "@medusajs/medusa/promotion";

export default defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: PromotionModule.linkable.promotion,
        isList: true,
    }
);