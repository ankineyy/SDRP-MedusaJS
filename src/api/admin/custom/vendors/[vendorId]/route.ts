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

export async function PUT(
    req: MedusaRequest,
    res: MedusaResponse
) {
    const vendorService = container.resolve<VendorService>(VENDOR_MODULE)
    const { vendorId } = req.params
    const { name, phone, tax_code, logo } = req.body as {
        name?: string
        phone?: string
        tax_code?: string
        logo?: string
    }

    if (!vendorId) {
        throw new Error("Vendor ID is required")
    }

    const result = await vendorService.updateVendor(vendorId, {
        name,
        phone,
        tax_code,
        logo
    })

    res.send(result)
}