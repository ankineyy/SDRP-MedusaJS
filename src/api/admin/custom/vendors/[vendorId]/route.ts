import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import VendorService from "../../../../../modules/vendor/vendor.service";

export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
) {
     const vendorService = container.resolve<VendorService>(VENDOR_MODULE)
     const { vendorId } = req.params

        if (!vendorId) {
            throw new Error("Vendor ID is required")
        } else {
            await vendorService.isValidVendor(vendorId)
        }
        const data = await vendorService.getVendorInf(vendorId)             
    
        res.send(data);
}