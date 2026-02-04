import {
    AuthenticatedMedusaRequest,
    MedusaRequest,
    MedusaResponse,
} from "@medusajs/framework/http"
import { HttpTypes } from "@medusajs/framework/types"
import { createVendorProductWorkflow } from "../../../../workflows/product/create.workflow"
import { container } from "@medusajs/framework"

type AdminCreateProductWithVendor =
    HttpTypes.AdminCreateProduct & {
        additional_data: {
            vendor_id: string
        }
    }


export const POST = async (
    req: AuthenticatedMedusaRequest<AdminCreateProductWithVendor>,
    res: MedusaResponse
) => {
    const { additional_data, ...product } = req.body

    const vendor_id = additional_data?.vendor_id;

    const { result } = await createVendorProductWorkflow(req.scope).run({
        input: {
            product,
            vendor_id,
        },
    })

    res.json({
        product: result.product,
    })
}