import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { addDraftOrderItemsWorkflow, beginDraftOrderEditWorkflow, confirmDraftOrderEditWorkflow, } from "@medusajs/medusa/core-flows";


type WorkflowInput = {
    order_id: string;
    user_id: string;
    addItems: {
        variant_id: string;
        quantity: number;
        compare_at_unit_price?: number;
        unit_price?: number;
        internal_note?: string;
        metadata?: Record<string, unknown>;
        title?: string;
    }[];
};

export const addItemsDraftOrderWorkflow = createWorkflow(
    WorkflowName.ADD_ITEMS_DRAFT_ORDER,
    function (input: WorkflowInput) {

        beginDraftOrderEditWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
            },
        });

        const addItems = addDraftOrderItemsWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
                items: input.addItems,
            },
        });

        confirmDraftOrderEditWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
                confirmed_by: input.user_id,
            },
        });

        return new WorkflowResponse(addItems);
    }
);