import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk";
import {
    createSalesChannelsWorkflow,
    deleteSalesChannelsWorkflow
} from "@medusajs/medusa/core-flows";
import { WorkflowStepName } from "../../../../enums/workflow.enum";

type WorkflowInput = {
    name: string;
    description: string | null;
    is_disabled: boolean;
};

export const createSalesChannelStep = createStep(
    WorkflowStepName.CREATE_SALES_CHANNEL_STEP,
    async (input: WorkflowInput, { container }) => {
        const { result: createdSalesChannel } =
            await createSalesChannelsWorkflow(container).run({
                input: {
                    salesChannelsData: [
                        {
                            name: input.name,
                            description: input.description,
                            is_disabled: false
                        }
                    ],
                },
            });

        const salesChannel = createdSalesChannel[0];
        return new StepResponse(salesChannel, salesChannel.id);
    },
    async (salesChannelId, { container }) => {
        if (!salesChannelId) {
            return;
        }

        await deleteSalesChannelsWorkflow(container).run({
            input: {
                ids: [salesChannelId],
            },
        });
    }
);