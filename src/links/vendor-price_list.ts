import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import PriceListModule from "@medusajs/medusa/pricing";

export default defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: PriceListModule.linkable.priceList,
        isList: true,
    }
);