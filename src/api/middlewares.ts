import { defineMiddlewares, authenticate, MedusaRequest, MedusaResponse, MedusaNextFunction } from "@medusajs/framework/http";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";


async function validateVendorHeader(
  req: MedusaRequest,
  _res: MedusaResponse,
  next: MedusaNextFunction
) {
  // bỏ qua /vendors/:vendorId
  if (/^\/vendors\/[^/]+$/.test(req.path)) {
    return next();
  }

  const vendor_id = req.headers["x-api-vendor"] as string;

  if (!vendor_id) {
    throw new MedusaError(
      MedusaErrorTypes.INVALID_DATA,
      "X-API-VENDOR invalid!"
    );
  }

  // có thể gán lại vào req để dùng trong route
  (req as any).vendor_id = vendor_id;

  return next();
}


export default defineMiddlewares({
  routes: [
    {
      matcher: "/admin/custom/*",
      methods: ["ALL"],
      middlewares: [
        authenticate("user", ["session", "bearer", "api-key"]),
        validateVendorHeader
      ],
    },
  ],
});