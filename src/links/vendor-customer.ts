import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import CustomerModule from "@medusajs/medusa/customer";

export default defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: CustomerModule.linkable.customer,
        isList: true,
    }
);