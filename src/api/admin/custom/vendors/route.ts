// src/api/vendors/products/route.ts

import {
    AuthenticatedMedusaRequest,
    MedusaResponse,
} from "@medusajs/framework/http"
import { HttpTypes } from "@medusajs/framework/types"
import { createVendorProductWorkflow } from "../../../../workflows/product/create.workflow"

export const POST = async (
    req: AuthenticatedMedusaRequest<HttpTypes.AdminCreateProduct>,
    res: MedusaResponse
) => {
    const body = req.body;

    res.json({ body })

    // const vendorId = req.query.vendor_id as string

    // const { result } = await createVendorProductWorkflow(req.scope).run({
    //     input: {
    //         product: req.validatedBody,
    //         additional_data: {
    //             vendor_id: vendorId,
    //         },
    //     },
    // })

    // res.json({
    //     product: result.product,
    // })
}