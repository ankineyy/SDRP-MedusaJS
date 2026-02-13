import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import CategoryModule from "@medusajs/medusa/product";

const VendorProductCategoryLink = defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: CategoryModule.linkable.productCategory,
        isList: true,
    }
);

export default VendorProductCategoryLink;