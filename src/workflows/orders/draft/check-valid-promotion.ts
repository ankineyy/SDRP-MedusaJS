import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { addDraftOrderItemsWorkflow, addDraftOrderPromotionWorkflow, beginDraftOrderEditWorkflow, confirmDraftOrderEditWorkflow, removeDraftOrderPromotionsWorkflow, } from "@medusajs/medusa/core-flows";


type WorkflowInput = {
    order_id: string;
    user_id: string;
    promo_code: string;
};

export const checkValidPromotionWorkflow = createWorkflow(
    "check-valid-promotion",
    function (input: WorkflowInput) {

        beginDraftOrderEditWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
            },
        });

        const promotionResult = addDraftOrderPromotionWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
                promo_codes: [input.promo_code],
            },
        });

        removeDraftOrderPromotionsWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
                promo_codes: [input.promo_code],
            },
        });

        confirmDraftOrderEditWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
                confirmed_by: input.user_id,
            },
        });

        return new WorkflowResponse(promotionResult.id);
    }
);