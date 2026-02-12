import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { variantsAvailabilityDto } from "../../../dto/variants-availability.dto";
import z from "zod";
import { container } from "@medusajs/framework";
import CustomVariantsService from "../../../../../../../modules/product-custom/variant-custom/variant-custom.service";
import { VARIANT_CUSTOM_MODULE } from "../../../../../../../modules/product-custom/variant-custom";
import { MedusaError } from "@medusajs/framework/utils";


export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
) {

    const { iitem } = req.params;

    if (!iitem) {
        throw new MedusaError(MedusaError.Types.INVALID_DATA, "Invalid iitem");
    }

    const customVariantService: CustomVariantsService = container.resolve(VARIANT_CUSTOM_MODULE);


    const data = await customVariantService.getDetailProductVariant(iitem);


    return res.send(data);
}
