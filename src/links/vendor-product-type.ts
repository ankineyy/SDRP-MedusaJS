import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import TypeModule from "@medusajs/medusa/product";

const VendorProductTypeLink = defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: TypeModule.linkable.productType,
        isList: true,
    }
);

export default VendorProductTypeLink;