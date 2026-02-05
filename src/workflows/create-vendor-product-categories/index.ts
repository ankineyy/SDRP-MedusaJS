import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import {
    createRemoteLinkStep,
    createProductCategoriesWorkflow,
} from "@medusajs/medusa/core-flows";
import { Modules } from "@medusajs/framework/utils";
import { WorkflowName } from "../../enums/workflow.enum";
import { VENDOR_MODULE } from "../../modules/vendor";

type WorkflowInput = {
    name: string,
    description: string,
    handle: string,
    is_active: boolean,
    is_internal: boolean,
    parent_category_id: string | null;
    metadata: Record<string, any> | null,
    rank: number,
    vendor_id: string;
};

export const createVendorProductCategoriesWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_PRODUCT_CATEGORY,
    (input: WorkflowInput) => {
        const createdVendorProductCategory = createProductCategoriesWorkflow.runAsStep({
            input: {
                product_categories: [
                    {
                        name: input.name,
                        description: input.description,
                        is_active: input.is_active,
                        is_internal: input.is_internal,
                        rank: input.rank,
                        handle: input.handle,
                        metadata: input.metadata,
                        parent_category_id: input.parent_category_id
                    }
                ],
            },
        });

        createRemoteLinkStep([
            {
                [VENDOR_MODULE]: {
                    vendor_id: input.vendor_id,
                },
                [Modules.PRODUCT]: {
                    product_category_id: createdVendorProductCategory[0].id
                },
            },
        ]);

        return new WorkflowResponse({
            product_categories: createdVendorProductCategory[0],
        });
    }
);