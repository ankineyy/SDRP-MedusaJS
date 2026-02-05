import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { linkVendorProductCategoryStep } from "./steps/link-vendor-product-category";
import { createProductCategoryStep } from "./steps/create-product-category";

type WorkflowInput = {
    name: string;
    description: string;
    handle: string;
    is_active: boolean;
    is_internal: boolean;
    parent_category_id: string | null;
    metadata: Record<string, any> | null;
    rank: number;
    vendor_id: string;
};

export const createVendorProductCategoriesWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_PRODUCT_CATEGORY,
    function (input: WorkflowInput) {
        const category = createProductCategoryStep({
            name: input.name,
            description: input.description,
            handle: input.handle,
            is_active: input.is_active,
            is_internal: input.is_internal,
            parent_category_id: input.parent_category_id,
            metadata: input.metadata,
            rank: input.rank,
        });

        linkVendorProductCategoryStep({
            vendor_id: input.vendor_id,
            product_category_id: category.id,
        });

        return new WorkflowResponse({
            product_categories: category,
        });
    }
);