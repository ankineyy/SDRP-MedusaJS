import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { beginDraftOrderEditWorkflow, confirmDraftOrderEditWorkflow, updateDraftOrderItemWorkflow, } from "@medusajs/medusa/core-flows";

type WorkflowInput = {
    order_id: string;
    user_id: string;
    updateItems: {
        id: string;
        quantity: number;
        compare_at_unit_price?: number;
        unit_price?: number;
        internal_note?: string;
    }[];
};

export const updateItemsDraftOrderWorkflow = createWorkflow(
    WorkflowName.UPDATE_ITEMS_DRAFT_ORDER,
    function (input: WorkflowInput) {

        beginDraftOrderEditWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
            },
        });

        const updateItems = updateDraftOrderItemWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
                items: input.updateItems,
            },
        });

        confirmDraftOrderEditWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
                confirmed_by: input.user_id,
            },
        });

        return new WorkflowResponse(updateItems);
    }
);