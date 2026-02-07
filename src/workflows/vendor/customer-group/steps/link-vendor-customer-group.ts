import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk";
import { LinkDefinition } from "@medusajs/framework/types";
import { Modules } from "@medusajs/framework/utils";
import { VENDOR_MODULE } from "../../../../modules/vendor";
import { WorkflowStepName } from "../../../../enums/workflow.enum";

type LinkVendorCustomerGroupInput = {
    vendor_id: string;
    customer_group_id: string;
};

export const linkVendorCustomerGroupStep = createStep(
    WorkflowStepName.LINK_VENDOR_CUSTOMER_GROUP_STEP,
    async (input: LinkVendorCustomerGroupInput, { container }): Promise<StepResponse<LinkDefinition>> => {
        const link = container.resolve("link");

        const linkDefinition: LinkDefinition = {
            [VENDOR_MODULE]: {
                vendor_id: input.vendor_id,
            },
            [Modules.CUSTOMER]: {
                customer_group_id: input.customer_group_id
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
