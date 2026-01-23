import { z } from "zod";
import { DateFilterType } from "./date-filter";

export const queryDTO = z.object({
  q: z.string().optional(),
  page: z
    .preprocess(
      (val) => (typeof val === "string" ? parseInt(val, 10) : val),
      z.number()
    )
    .optional(),
  limit: z
    .preprocess(
      (val) => (typeof val === "string" ? parseInt(val, 10) : val),
      z.number()
    )
    .optional(),
  page_size: z.preprocess(
    (val) => (typeof val === "string" ? parseInt(val, 10) : val),
    z.number().optional()
  ),
  categories_slug: z.array(z.string()).optional(),
  type: z.union([z.string(), z.array(z.string())]).optional(),
  method: z.union([z.string(), z.array(z.string())]).optional(),
  status: z.union([z.string(), z.array(z.string())]).optional(),
  sales_channel_id: z.union([z.string(), z.array(z.string())]).optional(),
  is_reported: z
    .preprocess((val) => val === "true" || val === true, z.boolean())
    .optional(),
  receiver_type: z.string().optional(),
  created_at: z
    .object({
      $gte: z
        .preprocess(
          (val) => (typeof val === "string" ? new Date(val) : val),
          z.date()
        )
        .optional(),
      $lte: z
        .preprocess(
          (val) => (typeof val === "string" ? new Date(val) : val),
          z.date()
        )
        .optional(),
    })
    .optional(),
  updated_at: z
    .object({
      $gte: z
        .preprocess(
          (val) => (typeof val === "string" ? new Date(val) : val),
          z.date()
        )
        .optional(),
      $lte: z
        .preprocess(
          (val) => (typeof val === "string" ? new Date(val) : val),
          z.date()
        )
        .optional(),
    })
    .optional(),
  date_type: z.nativeEnum(DateFilterType).optional(),
  from_unit_id: z.string().optional(),
  to_unit_id: z.string().optional(),
  product_type: z.string().optional(),
  formula_type: z.string().optional(),
  from_date: z
    .preprocess(
      (val) => (typeof val === "string" ? new Date(val) : val),
      z.date()
    )
    .optional(),
  to_date: z
    .preprocess(
      (val) => (typeof val === "string" ? new Date(val) : val),
      z.date()
    )
    .optional(),
  id: z.string().optional(),
});
