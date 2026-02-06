import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk";
import { LinkDefinition } from "@medusajs/framework/types";
import { Modules } from "@medusajs/framework/utils";
import { VENDOR_MODULE } from "../../../../modules/vendor";
import { WorkflowStepName } from "../../../../enums/workflow.enum";

type LinkVendorProductTagInput = {
    vendor_id: string;
    product_tag_id: string;
};

export const linkVendorProductTagStep = createStep(
    WorkflowStepName.LINK_VENDOR_PRODUCT_TAG_STEP,
    async (input: LinkVendorProductTagInput, { container }): Promise<StepResponse<LinkDefinition>> => {
        const link = container.resolve("link");

        const linkDefinition: LinkDefinition = {
            [VENDOR_MODULE]: {
                vendor_id: input.vendor_id,
            },
            [Modules.PRODUCT]: {
                product_tag_id: input.product_tag_id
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
