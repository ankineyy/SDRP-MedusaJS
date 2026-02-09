import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import CollectionModule from "@medusajs/medusa/product";

const VendorProductCollectionLink = defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: CollectionModule.linkable.productCollection,
        isList: true,
    }
);

export default VendorProductCollectionLink;