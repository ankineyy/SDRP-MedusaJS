import { MedusaError, Modules } from "@medusajs/framework/utils";
import { StepResponse } from "@medusajs/framework/workflows-sdk";
import { createCollectionsWorkflow } from "@medusajs/medusa/core-flows";
import { VENDOR_MODULE } from "../../../modules/vendor";
import { LinkDefinition } from "@medusajs/framework/types";


createCollectionsWorkflow.hooks.collectionsCreated(
    (async ({ collections, additional_data }, { container }) => {
        if (!additional_data?.vendor_id) {
            throw new MedusaError(
                MedusaError.Types.INVALID_DATA,
                "vendor_id is required in additional_data when create collection"
            );
        }

        const link = container.resolve("link");

        const links: LinkDefinition[] = [];

        for (const collection of collections) {
            links.push({
                [VENDOR_MODULE]: {
                    vendor_id: additional_data.vendor_id,
                },
                [Modules.PRODUCT]: {
                    product_collection_id: collection.id
                },
            });
        }

        await link.create(links);

        return new StepResponse(links, links);
    })
);