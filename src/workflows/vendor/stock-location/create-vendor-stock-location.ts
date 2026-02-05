import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { WorkflowName } from "../../../enums/workflow.enum";
import { StockLocationAddressInput } from "@medusajs/framework/types";
import { createStockLocationstep } from "./steps/create-stock-location";
import { linkVendorStockLocationStep } from "./steps/link-vendor-stock-location";


type WorkflowInput = {
    name: string;
    address: StockLocationAddressInput | string;
    metadata: Record<string, any> | null;
    address_id: string | null;
    vendor_id: string;
};

export const createVendorStockLocationWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_STOCK_LOCATION,
    function (input: WorkflowInput) {
        const stock_location = createStockLocationstep({
            name: input.name,
            address: input.address,
            address_id: input.address_id,
            metadata: input.metadata,
        });

        linkVendorStockLocationStep({
            vendor_id: input.vendor_id,
            stock_location_id: stock_location.id,
        });

        return new WorkflowResponse({
            stock_location: stock_location,
        });
    }
);