import { z } from "zod";
export const ProductQueryDto = z.object({
    skip: z
        .preprocess(
            (val) => (typeof val === "string" ? parseInt(val, 10) : val),
            z.number()
        )
        .default(0),
    take: z
        .preprocess(
            (val) => (typeof val === "string" ? parseInt(val, 10) : val),
            z.number()
        )
        .default(10),
    q: z.string().optional()
});