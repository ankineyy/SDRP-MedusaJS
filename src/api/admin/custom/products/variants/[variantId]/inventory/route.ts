import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { container } from "@medusajs/framework";
import CustomVariantsService from "../../../../../../../modules/product-custom/variant-custom/variant-custom.service";
import { VARIANT_CUSTOM_MODULE } from "../../../../../../../modules/product-custom/variant-custom";
import { MedusaError } from "@medusajs/framework/utils";


export async function GET(
    req: MedusaRequest & {
        location_id: string;
    },
    res: MedusaResponse
) {
    const { variantId } = req.params;

    if (!variantId) {
        throw new MedusaError(MedusaError.Types.INVALID_DATA, "Invalid variant_id");
    }

    const customVariantService: CustomVariantsService = container.resolve(VARIANT_CUSTOM_MODULE);

    // await customVariantService.existingVariant(variantId);

    const locationId = req.query.location_id as string;

    if (!locationId || locationId === "undefined") {
        throw new MedusaError(MedusaError.Types.INVALID_DATA, "Invalid location_id");
    }

    const data = await customVariantService.getInventoryVariant(variantId, locationId);


    return res.json(data);
}
