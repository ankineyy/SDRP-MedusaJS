import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import TagModule from "@medusajs/medusa/product";

const VendorProductTagLink = defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: TagModule.linkable.productTag,
        isList: true,
    }
);

export default VendorProductTagLink;