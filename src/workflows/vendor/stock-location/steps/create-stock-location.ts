import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk";
import {
    createStockLocationsWorkflow,
    deleteStockLocationsWorkflow
} from "@medusajs/medusa/core-flows";
import { WorkflowStepName } from "../../../../enums/workflow.enum";
import { StockLocationAddressInput } from "@medusajs/framework/types";

type WorkflowInput = {
    name: string;
    address: StockLocationAddressInput | string;
    metadata: Record<string, any> | null;
    address_id: string | null;
};

export const createStockLocationstep = createStep(
    WorkflowStepName.CREATE_SALES_CHANNEL_STEP,
    async (input: WorkflowInput, { container }) => {
        const { result: createdStockLocation } =
            await createStockLocationsWorkflow(container).run({
                input: {
                    locations: [{
                        name: input.name,
                        address: input.address,
                        address_id: input.address_id,
                        metadata: input.metadata,
                    }]
                },
            });

        const stockLocation = createdStockLocation[0];
        return new StepResponse(stockLocation, stockLocation.id);
    },
    async (stockLocationId, { container }) => {
        if (!stockLocationId) {
            return;
        }

        await deleteStockLocationsWorkflow(container).run({
            input: {
                ids: [stockLocationId],
            },
        });
    }
);