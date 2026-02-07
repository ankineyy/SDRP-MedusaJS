import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { beginDraftOrderEditWorkflow, confirmDraftOrderEditWorkflow, updateDraftOrderItemWorkflow, } from "@medusajs/medusa/core-flows";


type WorkflowInput = {
    order_id: string;
    user_id: string;
    removeItems: {
        id: string;
        quantity: number;
    }[];
};

export const removeItemsDraftOrderWorkflow = createWorkflow(
    WorkflowName.REMOVE_ITEMS_DRAFT_ORDER,
    function (input: WorkflowInput) {

        beginDraftOrderEditWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
            },
        });

        const removeItems = updateDraftOrderItemWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
                items: input.removeItems,
            },
        });

        confirmDraftOrderEditWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
                confirmed_by: input.user_id,
            },
        });

        return new WorkflowResponse(removeItems);
    }
);