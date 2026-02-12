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
  ],
});
