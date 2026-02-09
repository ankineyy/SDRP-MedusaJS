import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import SalesChannelModule from "@medusajs/medusa/sales-channel";

export default defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: SalesChannelModule.linkable.salesChannel,
        isList: true,
    }
);