import { z } from "zod";
import { DateFilterType } from "./date-filter";

export const queryDTO = z.object({
  q: z.string().optional(),
  limit: z
    .preprocess(
      (val) => (typeof val === "string" ? parseInt(val, 10) : val),
      z.number()
    )
    .optional(),
  skip: z.preprocess(
    (val) => (typeof val === "string" ? parseInt(val, 10) : val),
    z.number().optional()
  ),
  take: z.preprocess(
    (val) => (typeof val === "string" ? parseInt(val, 10) : val),
    z.number().optional()
  ),
  created_at: z.enum(["ASC", "DESC"]).optional(),
  updated_at: z.enum(["ASC", "DESC"]).optional(),
  date_type: z.nativeEnum(DateFilterType).optional(),
  groups: z.array(z.string()).optional(),
});
