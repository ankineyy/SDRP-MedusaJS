import { createCustomersWorkflow } from "@medusajs/medusa/core-flows";
import { MedusaError, Modules } from "@medusajs/framework/utils";
import { StepResponse } from "@medusajs/framework/workflows-sdk";
import { LinkDefinition } from "@medusajs/framework/types";
import { VENDOR_MODULE } from "../../../modules/vendor";

createCustomersWorkflow.hooks.customersCreated(
    (async ({ customers, additional_data }, { container }) => {
        if (!additional_data?.vendor_id) {
            throw new MedusaError(
                MedusaError.Types.INVALID_DATA,
                "vendor_id is required in additional_data when create customer"
            );
        }

        const link = container.resolve("link");

        const links: LinkDefinition[] = [];

        for (const customer of customers) {
            links.push({
                [VENDOR_MODULE]: {
                    vendor_id: additional_data.vendor_id,
                },
                [Modules.CUSTOMER]: {
                    customer_id: customer.id,
                },
            });
        }

        await link.create(links);

        return new StepResponse(links, links);
    })
);