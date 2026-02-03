import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { variantsAvailabilityDto } from "../dto/variants-availability.dto";
import z from "zod";
import CustomVariantsService from "../../../../../modules/custom-variants/custom-variant.service";
import { container } from "@medusajs/framework";
import { CUSTOM_VARIANTS_MODULE } from "../../../../../modules/custom-variants";


export async function POST(
    req: MedusaRequest & { body: z.infer<typeof variantsAvailabilityDto> },
    res: MedusaResponse
) {

    const { variant_id, sales_channel_id } = req.body;



    const customVariantService: CustomVariantsService = container.resolve(CUSTOM_VARIANTS_MODULE);


    const data = await customVariantService.getVariantAvailability(sales_channel_id, variant_id)


    return res.send(data);
}
