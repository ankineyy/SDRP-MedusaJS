import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import Medusa from "@medusajs/js-sdk"

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
) {
  
  const sdk = new Medusa({
    baseUrl: process.env.MEDUSA_BACKEND_URL || "/",
    apiKey: process.env.MEDUSA_API_KEY,
  });

  const { products } = await sdk.admin.product.list();

  res.json(products);

}
