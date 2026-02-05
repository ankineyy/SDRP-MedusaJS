import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { createProductTagStep } from "./steps/create-product-tag";
import { linkVendorProductTagStep } from "./steps/link-vendor-product-tag";

type WorkflowInput = {
    value: string;
    vendor_id: string;
};

export const createVendorProductTagWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_PRODUCT_TAG,
    function (input: WorkflowInput) {
        const productTag = createProductTagStep({
            value: input.value,
        });

        linkVendorProductTagStep({
            vendor_id: input.vendor_id,
            product_tag_id: productTag.id,
        });

        return new WorkflowResponse({
            product_tag: productTag,
        });
    }
);