import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import {
    createRemoteLinkStep,
    createSalesChannelsWorkflow,
} from "@medusajs/medusa/core-flows";
import { Modules } from "@medusajs/framework/utils";
import { WorkflowName } from "../../enums/workflow.enum";
import { VENDOR_MODULE } from "../../modules/vendor";

type WorkflowInput = {
    name: string;
    description: string | null;
    is_disabled: boolean;
    vendor_id: string;
};

export const createVendorSaleChannelWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_SALE_CHANNEL,
    (input: WorkflowInput) => {
        const createdVendorSaleChannel = createSalesChannelsWorkflow.runAsStep({
            input: {
                salesChannelsData: [
                    {
                        name: input.name,
                        description: input.description,
                        is_disabled: false
                    }
                ],
            },
        });

        createRemoteLinkStep([
            {
                [VENDOR_MODULE]: {
                    vendor_id: input.vendor_id,
                },
                [Modules.SALES_CHANNEL]: {
                    sales_channel_id: createdVendorSaleChannel[0].id,
                },
            },
        ]);

        return new WorkflowResponse({
            sales_channel: createdVendorSaleChannel[0],
        });
    }
);