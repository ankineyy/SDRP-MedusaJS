import { container } from "@medusajs/framework";
import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { VENDOR_MODULE } from "../../../../modules/vendor";
import VendorService from "../../../../modules/vendor/vendor.service";

export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
) {
     const vendorService = container.resolve<VendorService>(VENDOR_MODULE)
    
    
        const data = await vendorService.getListVendor({
            skip: Number(req.query.skip) || 0,
            take: Number(req.query.take) || 10,
            name: req.query.name ? String(req.query.name) : undefined,
        })
    
        res.send(data);
}

export async function POST(
    req: MedusaRequest,
    res: MedusaResponse
) {
    const vendorService = container.resolve<VendorService>(VENDOR_MODULE)
    
    try {
        const data = await vendorService.createVendor(req.body as {
            name: string
            handle?: string
            email: string
            logo?: string
            phone?: string
            address?: string
            tax_code?: string
            metadata?: Record<string, any>
        })
        res.status(201).send(data)
    } catch (error) {
        res.status(400).send({
            status: "error",
            message: error instanceof Error ? error.message : "Failed to create vendor",
            error,
        })
    }
}