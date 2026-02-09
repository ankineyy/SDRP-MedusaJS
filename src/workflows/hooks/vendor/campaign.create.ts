import { LinkDefinition } from "@medusajs/framework/types";
import { MedusaError, Modules } from "@medusajs/framework/utils";
import { StepResponse } from "@medusajs/framework/workflows-sdk";
import { createCampaignsWorkflow } from "@medusajs/medusa/core-flows";
import { VENDOR_MODULE } from "../../../modules/vendor";

createCampaignsWorkflow.hooks.campaignsCreated(
    (async ({ campaigns, additional_data }, { container }) => {
        if (!additional_data?.vendor_id) {
            throw new MedusaError(
                MedusaError.Types.INVALID_DATA,
                "vendor_id is required in additional_data when create campaign"
            );
        }

        const link = container.resolve("link");

        const links: LinkDefinition[] = [];

        for (const campaign of campaigns) {
            links.push({
                [VENDOR_MODULE]: {
                    vendor_id: additional_data.vendor_id,
                },
                [Modules.PROMOTION]: {
                    campaign_id: campaign.id,
                },
            });
        }

        await link.create(links);

        return new StepResponse(links, links);
    })
);