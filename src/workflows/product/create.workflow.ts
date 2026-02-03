// src/workflows/create-vendor-product/index.ts

import {
    createWorkflow,
    WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import {
    createProductsWorkflow,
    CreateProductsWorkflowInput,
    createRemoteLinkStep,
} from "@medusajs/medusa/core-flows"
import { Modules } from "@medusajs/framework/utils"
import { CreateProductWorkflowInputDTO } from "@medusajs/framework/types"
import { VENDOR_MODULE } from "../../modules/vendor" // token module vendor của bạn
import { WorkflowName } from "../../enums/workflow.enum"

type WorkflowInput = {
    product: CreateProductWorkflowInputDTO
    vendor_id: string
}

export const createVendorProductWorkflow = createWorkflow(
    WorkflowName.CREATE_PRODUCT,
    (input: WorkflowInput) => {
        // 1. Tạo product bằng core workflow
        const createdProducts = createProductsWorkflow.runAsStep({
            input: {
                products: [input.product],

                // nếu muốn truyền thêm data khác vào hook của createProductsWorkflow
                // additional_data: input.additional_data,
            } as CreateProductsWorkflowInput,
        })

        // 2. Tạo link giữa vendor và product bằng createRemoteLinkStep
        createRemoteLinkStep([
            {
                [VENDOR_MODULE]: {
                    vendor_id: input.vendor_id,
                },
                [Modules.PRODUCT]: {
                    product_id: createdProducts[0].id,
                },
            },
        ])

        // 3. Trả về product đã tạo
        return new WorkflowResponse({
            product: createdProducts[0],
        })
    }
)