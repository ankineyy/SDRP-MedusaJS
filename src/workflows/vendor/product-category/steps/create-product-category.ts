import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk";
import {
    createProductCategoriesWorkflow,
    deleteProductCategoriesWorkflow,
} from "@medusajs/medusa/core-flows";
import { WorkflowName } from "../../../../enums/workflow.enum";

type CreateVendorProductCategoryStepInput = {
    name: string;
    description: string;
    handle: string;
    is_active: boolean;
    is_internal: boolean;
    parent_category_id: string | null;
    metadata: Record<string, any> | null;
    rank: number;
};

export const createProductCategoryStep = createStep(
    WorkflowName.CREATE_VENDOR_PRODUCT_CATEGORY,
    async (input: CreateVendorProductCategoryStepInput, { container }) => {
        const { result: createdCategories } =
            await createProductCategoriesWorkflow(container).run({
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
                            parent_category_id: input.parent_category_id,
                        },
                    ],
                },
            });

        const category = createdCategories[0];
        return new StepResponse(category, category.id);
    },
    async (categoryId, { container }) => {
        if (!categoryId) {
            return;
        }

        // rollback: xoá product category vừa tạo
        await deleteProductCategoriesWorkflow(container).run({
            input: [categoryId],
        });

    }

);