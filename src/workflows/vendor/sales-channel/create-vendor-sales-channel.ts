import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { createSalesChannelStep } from "./steps/create-sale-channel";
import { linkVendorSalesChannelStep } from "./steps/link-vendor-sales-channel";


type WorkflowInput = {
    name: string;
    description: string | null;
    is_disabled: boolean;
    vendor_id: string;
};

export const createVendorSalesChannelWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_SALE_CHANNEL,
    function (input: WorkflowInput) {
        const category = createSalesChannelStep({
            name: input.name,
            description: input.description,
            is_disabled: false
        });

        linkVendorSalesChannelStep({
            vendor_id: input.vendor_id,
            sales_channel_id: category.id,
        });

        return new WorkflowResponse({
            sales_channel: category,
        });
    }
);