import { z } from "zod";
export const ProductQueryDto = z.object({
    page: z
        .preprocess(
            (val) => (typeof val === "string" ? parseInt(val, 10) : val),
            z.number()
        )
        .default(1),
    limit: z
        .preprocess(
            (val) => (typeof val === "string" ? parseInt(val, 10) : val),
            z.number()
        )
        .default(10)
});