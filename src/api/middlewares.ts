import {
  defineMiddlewares,
  authenticate,
  MedusaRequest,
  MedusaResponse,
  MedusaNextFunction,
  validateAndTransformBody,
} from "@medusajs/framework/http";
import { MedusaError, validate } from "@medusajs/framework/utils";
import { CreateGoodsReceiptSchema } from "./admin/custom/vendors/inventory/goods-receipts/dto/update-stock.dto";
function requireVendorHeader(
  req: MedusaRequest,
  res: MedusaResponse,
  next: MedusaNextFunction,
) {
  const vendorId = req.headers["x-api-vendor"] as string | undefined;

  if (!vendorId || vendorId.trim().length === 0) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "X-API-VENDOR header is missing or empty!",
    );
  }

  // lưu lại để route dùng
  (req as any).vendor_id = vendorId;

  next();
}

function requireSalesChannel(
  req: MedusaRequest,
  res: MedusaResponse,
  next: MedusaNextFunction,
) {
  const q = (req.query ?? {}) as Record<string, unknown>;

  // case 1: ?sales_channel_id=xxx
  const single = typeof q.sales_channel_id === "string" ? q.sales_channel_id.trim() : "";

  // case 2: ?sales_channel_id[]=a&sales_channel_id[]=b
  // tuỳ parser, key có thể là "sales_channel_id[]" hoặc "sales_channel_id"
  const arrRaw =
    (q["sales_channel_id[]"] as unknown) ??
    (Array.isArray(q.sales_channel_id) ? q.sales_channel_id : undefined);

  const arr =
    Array.isArray(arrRaw)
      ? arrRaw
        .map((v) => (typeof v === "string" ? v.trim() : ""))
        .filter(Boolean)
      : [];

  const hasAny = Boolean(single) || arr.length > 0;

  if (!hasAny) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Invaliad sales channel!"
    );
  }

  (req as any).sales_channel_ids = arr.length ? arr : single ? [single] : [];

  next();
}


export default defineMiddlewares({
  routes: [
    {
      matcher: "/admin/custom/*",
      methods: ["ALL"],
      middlewares: [authenticate("user", ["session", "bearer", "api-key"])],
    },
    {
      matcher: "/admin/custom/vendors/*",
      middlewares: [requireVendorHeader],
    },
    {
      matcher: "/admin/custom/products/:id",
      methods: ["GET"],
      middlewares: [requireVendorHeader],
    },
    {
      matcher: "/admin/custom/vendors/inventory/goods-receipts",
      methods: ["POST"],
      middlewares: [validateAndTransformBody(CreateGoodsReceiptSchema)],
    },
    {
      matcher: "/admin/products",
      methods: ["GET"],
      middlewares: [requireSalesChannel],
    },
  ],
});
