import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";


type WorkflowInput = {
    value: string;
    metadata: Record<string, any>,
    vendor_id: string;
};

export const createVendorSalesChannelWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_PRODUCT_TAG,
    function (input: WorkflowInput) {

    }
);