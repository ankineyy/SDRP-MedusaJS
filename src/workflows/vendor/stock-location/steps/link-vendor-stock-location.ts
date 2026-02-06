import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk";
import { LinkDefinition } from "@medusajs/framework/types";
import { Modules } from "@medusajs/framework/utils";
import { VENDOR_MODULE } from "../../../../modules/vendor";
import { WorkflowStepName } from "../../../../enums/workflow.enum";

type LinkVendorStockLocationInput = {
    vendor_id: string;
    stock_location_id: string;
};

export const linkVendorStockLocationStep = createStep(
    WorkflowStepName.LINK_VENDOR_STOCK_LOCATION_STEP,
    async (input: LinkVendorStockLocationInput, { container }): Promise<StepResponse<LinkDefinition>> => {
        const link = container.resolve("link");

        const linkDefinition: LinkDefinition = {
            [VENDOR_MODULE]: {
                vendor_id: input.vendor_id,
            },
            [Modules.STOCK_LOCATION]: {
                stock_location_id: input.stock_location_id
            },
        };


        await link.create([linkDefinition]);

        return new StepResponse(linkDefinition, linkDefinition);
    },
    async (linkDefinition, { container }) => {
        if (!linkDefinition) return;

        const link = container.resolve("link");
        await link.dismiss([linkDefinition]);
    }
);
