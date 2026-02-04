import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { variantsAvailabilityDto } from "../../dto/variants-availability.dto";
import z from "zod";
import { container } from "@medusajs/framework";
import CustomVariantsService from "../../../../../../modules/product-custom/variant-custom/variant-custom.service";
import { VARIANT_CUSTOM_MODULE } from "../../../../../../modules/product-custom/variant-custom";


export async function POST(
    req: MedusaRequest & { body: z.infer<typeof variantsAvailabilityDto> },
    res: MedusaResponse
) {

    const { variant_id, sales_channel_id } = req.body;



    const customVariantService: CustomVariantsService = container.resolve(VARIANT_CUSTOM_MODULE);


    const data = await customVariantService.getVariantAvailability(sales_channel_id, variant_id)


    return res.send(data);
}
