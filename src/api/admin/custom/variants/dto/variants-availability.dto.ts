import { z } from "zod";
export const variantsAvailabilityDto = z.object({
    variant_id: z.string(),
    sales_channel_id: z.string()
});