import { MedusaError, Modules } from "@medusajs/framework/utils";
import { StepResponse } from "@medusajs/framework/workflows-sdk";
import { createOrderWorkflow } from "@medusajs/medusa/core-flows";
import { VENDOR_MODULE } from "../../../modules/vendor";
import { LinkDefinition } from "@medusajs/framework/types";


createOrderWorkflow.hooks.orderCreated(
    (async ({ order, additional_data }, { container }) => {
        if (!additional_data?.vendor_id) {
            throw new MedusaError(
                MedusaError.Types.INVALID_DATA,
                "vendor_id is required in additional_data when create order"
            );
        }

        const link = container.resolve("link");

        const links: LinkDefinition[] = [];

        links.push({
            [VENDOR_MODULE]: {
                vendor_id: additional_data.vendor_id,
            },
            [Modules.ORDER]: {
                order_id: order.id
            },
        });

        await link.create(links);

        return new StepResponse(links, links);
    })
);