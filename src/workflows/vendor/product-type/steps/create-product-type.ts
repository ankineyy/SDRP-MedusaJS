import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk";
import {
    createProductTypesWorkflow,
    deleteProductTypesWorkflow,
} from "@medusajs/medusa/core-flows";
import { WorkflowName } from "../../../../enums/workflow.enum";

type CreateProductTypeStepInput = {
    value: string;
    metadata: Record<string, any>;
};

export const createProductTypeStep = createStep(
    WorkflowName.CREATE_VENDOR_PRODUCT_TYPE,
    async (input: CreateProductTypeStepInput, { container }) => {
        const { result: productTypes } =
            await createProductTypesWorkflow(container).run({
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
        return new StepResponse(productType, productType.id);
    },
    async (productTypeId, { container }) => {
        if (!productTypeId) {
            return;
        }

        await deleteProductTypesWorkflow(container).run({
            input: {
                ids: [productTypeId],
            }
        });

    }

);