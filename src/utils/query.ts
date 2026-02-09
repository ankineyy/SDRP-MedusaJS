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
});
