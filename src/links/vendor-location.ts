import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import LocationModule from "@medusajs/medusa/stock-location";

export default defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: LocationModule.linkable.stockLocation,
        isList: true,
    }
);