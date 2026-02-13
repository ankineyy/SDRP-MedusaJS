import { defineLink } from "@medusajs/framework/utils";
import ProductModule from "@medusajs/medusa/product";
import VendorModule from "../modules/vendor";

const VendorProductLink = defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: ProductModule.linkable.product,
        isList: true,
    }
);

export default VendorProductLink;