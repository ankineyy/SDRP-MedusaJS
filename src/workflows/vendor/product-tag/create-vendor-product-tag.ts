import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import {
    createProductTagsWorkflow,
} from "@medusajs/medusa/core-flows";
import { linkVendorProductTagStep } from "./steps/link-vendor-product-tag";
import { WorkflowName } from "../../../enums/workflow.enum";

type WorkflowInput = {
    value: string;
    vendor_id: string;
};

export const createVendorProductTagWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_PRODUCT_TAG,
    function (input: WorkflowInput) {
        const productTags = createProductTagsWorkflow.runAsStep({
            input: {
                product_tags: [
                    { value: input.value },
                ],
            },
        });

        const productTag = productTags[0];

        linkVendorProductTagStep({
            vendor_id: input.vendor_id,
            product_tag_id: productTag.id,
        });

        return new WorkflowResponse({
            product_tag: productTag,
        });
    }
);