import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import {
    createRemoteLinkStep,
    createStockLocationsWorkflow,
} from "@medusajs/medusa/core-flows"
import { Modules } from "@medusajs/framework/utils"
import { WorkflowName } from "../../enums/workflow.enum"
import { VENDOR_MODULE } from "../../modules/vendor"
import { StockLocationAddressInput } from "@medusajs/framework/types"

type WorkflowInput = {
    name: string
    address: StockLocationAddressInput | string
    metadata: Record<string, any> | null
    address_id: string | null
    vendor_id: string
}

export const createVendorStockLocationWorkflow = createWorkflow(
    WorkflowName.CREATE_VENDOR_STOCK_LOCATION,
    (input: WorkflowInput) => {

        const createdVendorStockLocation = createStockLocationsWorkflow.runAsStep({
            input: {
                locations: [{
                    name: input.name,
                    address: input.address,
                    address_id: input.address_id,
                    metadata: input.metadata,
                }]
            },
        })

        createRemoteLinkStep([
            {
                [VENDOR_MODULE]: {
                    vendor_id: input.vendor_id,
                },
                [Modules.STOCK_LOCATION]: {
                    stock_location_id: createdVendorStockLocation[0].id
                },
            },
        ])

        return new WorkflowResponse({
            stock_location: createdVendorStockLocation[0],
        })
    }
)