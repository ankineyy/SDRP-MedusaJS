import { defineLink } from "@medusajs/framework/utils";
import VendorModule from "../modules/vendor";
import CampaignModule from "@medusajs/medusa/promotion";

export default defineLink(
    VendorModule.linkable.vendor,
    {
        linkable: CampaignModule.linkable.campaign,
        isList: true,
    }
);