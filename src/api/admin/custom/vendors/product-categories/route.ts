import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { container } from "@medusajs/framework";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { ProductQueryDto } from "../../products/dto/products-query.dto";
import { z } from "@medusajs/framework/zod";
import VendorProductCategoryLink from "../../../../../links/vendor-product-category";

export async function GET(
    req: MedusaRequest & { query: z.infer<typeof ProductQueryDto> },
    res: MedusaResponse
) {

    const vendor_id = req.headers["x-api-vendor"] as string

    if (!vendor_id) {
        throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "X-API-VENDOR invalid!")
    }

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE)

    await vendorService.isValidVendor(vendor_id)

    const { page, limit } = ProductQueryDto.parse(req.query)

    const entity = VendorProductCategoryLink.entryPoint

    const data = await vendorService.getVendorProductCategories(entity, vendor_id, page, limit)

    res.send(data)
}
