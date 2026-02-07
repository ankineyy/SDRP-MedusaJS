import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import CustomerGroupModule from "@medusajs/medusa/customer";

const VendorCustomerGroupLink = defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: CustomerGroupModule.linkable.customerGroup.id,
        isList: true,
    }
);

export default VendorCustomerGroupLink;