import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import Medusa from "@medusajs/js-sdk";
import ProductCustomService from "../../../../../modules/product-custom/product-custom.service";
import { container } from "@medusajs/framework";
import { PRODUCT_CUSTOM_MODULE } from "../../../../../modules/product-custom";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";

export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
) {

    const productService: ProductCustomService = container.resolve(PRODUCT_CUSTOM_MODULE);

    const { id } = req.params;

    if (!id) {
        throw new MedusaError(MedusaErrorTypes.INVALID_ARGUMENT, "Invalid data");
    }

    const vendorId = req.headers["x-api-vendor"] as string;

    // await productService.checkVendorProduct(id, vendorId);

    const data = await productService.getDetailProduct(id);

    res.send(data);

}
