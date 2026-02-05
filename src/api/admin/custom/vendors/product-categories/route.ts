import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { MedusaError, MedusaErrorTypes } from "@medusajs/framework/utils";
import { container } from "@medusajs/framework";
import VendorService from "../../../../../modules/vendor/vendor.service";
import { VENDOR_MODULE } from "../../../../../modules/vendor";
import { ProductQueryDto } from "../../products/dto/products-query.dto";
import { z } from "@medusajs/framework/zod";
import { CreateVendorProductCategoriesDto } from "../dto/vendor.dto";
import { createVendorProductCategoriesWorkflow } from "../../../../../workflows/create-vendor-product-categories";
import { createHanlde } from "../../../../../utils";

export async function GET(
    req: MedusaRequest & { query: z.infer<typeof ProductQueryDto>; },
    res: MedusaResponse
) {

    const vendor_id = req.headers["x-api-vendor"] as string;

    if (!vendor_id) {
        throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "X-API-VENDOR invalid!");
    }

    const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

    await vendorService.isValidVendor(vendor_id);

    const { skip, take, q } = ProductQueryDto.parse(req.query);


    const data = await vendorService.getVendorProductCategories(vendor_id, { skip, take, name: q });

    res.send(data);
}

export async function POST(
    req: MedusaRequest & {
        body: z.infer<typeof CreateVendorProductCategoriesDto>;
    },
    res: MedusaResponse
) {
    try {
        const vendor_id = req.headers["x-api-vendor"] as string;

        if (!vendor_id) {
            throw new MedusaError(MedusaErrorTypes.INVALID_DATA, "X-API-VENDOR invalid!");
        }

        const vendorService = container.resolve<VendorService>(VENDOR_MODULE);

        await vendorService.isValidVendor(vendor_id);

        const { handle, ...payload } = req.body;

        const slug = handle ? handle : createHanlde(payload.name);

        const data = await createVendorProductCategoriesWorkflow(req.scope).run({
            input: {
                ...payload,
                handle: slug,
                vendor_id
            },
        });

        res.status(200).json({
            status: "success",
            message: "Product-categories created successfully",
            data: data?.result?.product_categories
        });
    } catch (error) {
        console.log(error);

        res.status(400).json({
            status: "error",
            message: error instanceof Error ? error.message : "Failed to create product-categories",
            error,
        });
    }
}