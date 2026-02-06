import {
    createWorkflow,
    transform,
    when,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName, WorkflowStepName } from "../../enums/workflow.enum";
import { addDraftOrderItemsWorkflow, beginDraftOrderEditWorkflow, confirmDraftOrderEditWorkflow, removeDraftOrderActionItemWorkflow, updateDraftOrderItemWorkflow } from "@medusajs/medusa/core-flows";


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
    updateItems: {
        id: string;
        quantity: number;
        compare_at_unit_price?: number;
        unit_price?: number;
        internal_note?: string;
    }[];

    removeItems: {
        id: string;
        quantity: number;
    }[];
};

export const editDraftOrderWorkflow = createWorkflow(
    WorkflowName.EDIT_DRAFT_ORDER,
    function (input: WorkflowInput) {

        // bắt đầu draft order edit: 1
        const draftOrderEdit =
            beginDraftOrderEditWorkflow.runAsStep({
                input: {
                    order_id: input.order_id,
                },
            }).config({ name: WorkflowStepName.BEGIN_DRAFT_ORDER_EDIT_STEP });

        //@ts-ignore // bỏ qua cảnh báo TypeScript không suy luận nổi kiểu (union quá phức tạp)
        // thêm items: 2
        const addItems = when(input, (i) => i.addItems.length > 0)
            .then(() => {
                return addDraftOrderItemsWorkflow.runAsStep({
                    input: {
                        order_id: input.order_id,
                        items: input.addItems
                    },
                }).config({ name: WorkflowStepName.DRAFT_ORDER_ADD_ITEMS_STEP });
            });

        // update items: 3
        const updateItems = when(input, (i) => i.updateItems.length > 0)
            .then(() => {
                return updateDraftOrderItemWorkflow.runAsStep({
                    input: {
                        order_id: input.order_id,
                        items: input.updateItems
                    },
                }).config({ name: WorkflowStepName.DRAFT_ORDER_UPDATE_ITEMS_STEP });
            });

        // remove items: 4
        const removeItems = when(input, (i) => i.removeItems.length > 0)
            .then(() => {
                return updateDraftOrderItemWorkflow.runAsStep({
                    input: {
                        order_id: input.order_id,
                        items: input.removeItems
                    },
                }).config({ name: WorkflowStepName.DRAFT_ORDER_REMOVE_ITEMS_STEP });
            });

        // confirm edit: 5
        const confirmEdit = confirmDraftOrderEditWorkflow.runAsStep({
            input: {
                order_id: input.order_id,
                confirmed_by: input.user_id
            },
        }).config({ name: WorkflowStepName.DRAFT_ORDER_CONFIRM_EDIT_STEP });

        const response = transform({ input, addItems, updateItems, removeItems, confirmEdit }, (data) => ({
            order_id: data.input.order_id,
            add_items: data.addItems,
            update_items: data.updateItems,
            remove_items: data.removeItems,
            confirm_edit: data.confirmEdit,
        }));

        return new WorkflowResponse(response);

    }
);