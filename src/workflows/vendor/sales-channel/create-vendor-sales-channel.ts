import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { linkVendorSalesChannelStep } from "./steps/link-vendor-sales-channel";
import { createSalesChannelsWorkflow } from "@medusajs/medusa/core-flows";


type WorkflowInput = {
    name: string;
    description: string | null;
    is_disabled: boolean;
    vendor_id: string;
};

export const createVendorSalesChannelWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_SALE_CHANNEL,
    function (input: WorkflowInput) {
        const createdSalesChannel =
            createSalesChannelsWorkflow.runAsStep({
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

        const salesChannel = createdSalesChannel[0];

        linkVendorSalesChannelStep({
            vendor_id: input.vendor_id,
            sales_channel_id: salesChannel.id,
        });

        return new WorkflowResponse({
            sales_channel: salesChannel,
        });
    }
);