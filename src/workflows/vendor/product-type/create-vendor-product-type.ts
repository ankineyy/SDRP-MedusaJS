import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { linkVendorProductTypeStep } from "./steps/link-vendor-product-type";
import { createProductTypesWorkflow } from "@medusajs/medusa/core-flows";

type WorkflowInput = {
    value: string;
    metadata: Record<string, any>,
    vendor_id: string;
};
export const createVendorProductTypeWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_PRODUCT_TYPE,
    function (input: WorkflowInput) {
        const productTypes =
            createProductTypesWorkflow.runAsStep({
                input: {
                    product_types: [
                        {
                            value: input.value,
                            metadata: input.metadata,
                        },
                    ],
                },
            });

        const productType = productTypes[0];

        linkVendorProductTypeStep({
            vendor_id: input.vendor_id,
            product_type_id: productType.id,
        });

        return new WorkflowResponse({
            product_type: productType,
        });
    }
);