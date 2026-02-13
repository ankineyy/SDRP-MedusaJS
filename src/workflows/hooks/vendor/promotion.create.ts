import { LinkDefinition } from "@medusajs/framework/types";
import { MedusaError, Modules } from "@medusajs/framework/utils";
import { createPromotionsWorkflow } from "@medusajs/medusa/core-flows";
import { VENDOR_MODULE } from "../../../modules/vendor";
import { StepResponse } from "@medusajs/framework/workflows-sdk";

createPromotionsWorkflow.hooks.promotionsCreated(
    (async ({ promotions, additional_data }, { container }) => {
        if (!additional_data?.vendor_id) {
            throw new MedusaError(
                MedusaError.Types.INVALID_DATA,
                "vendor_id is required in additional_data when create promotion"
            );
        }

        const link = container.resolve("link");

        const links: LinkDefinition[] = [];

        for (const promotion of promotions) {
            links.push({
                [VENDOR_MODULE]: {
                    vendor_id: additional_data.vendor_id,
                },
                [Modules.PROMOTION]: {
                    promotion_id: promotion.id,
                },
            });
        }

        await link.create(links);

        return new StepResponse(links, links);
    })
);