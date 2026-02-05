import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk";
import {
    createProductTagsWorkflow,
    deleteProductTagsWorkflow,
} from "@medusajs/medusa/core-flows";
import { WorkflowName } from "../../../../enums/workflow.enum";

type CreateProductTagStepInput = {
    value: string;
};

export const createProductTagStep = createStep(
    WorkflowName.CREATE_VENDOR_PRODUCT_TAG,
    async (input: CreateProductTagStepInput, { container }) => {
        const { result: productTags } =
            await createProductTagsWorkflow(container).run({
                input: {
                    product_tags: [
                        {
                            value: input.value,
                        },
                    ],
                },
            });

        const productTag = productTags[0];
        return new StepResponse(productTag, productTag.id);
    },
    async (productTagId, { container }) => {
        if (!productTagId) {
            return;
        }

        await deleteProductTagsWorkflow(container).run({
            input: {
                ids: [productTagId],
            }
        });

    }

);