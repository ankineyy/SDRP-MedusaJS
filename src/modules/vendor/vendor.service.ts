import { ContainerRegistrationKeys, MedusaError, MedusaErrorTypes, MedusaService } from "@medusajs/framework/utils"
import Vendor from "./models/vendor"
import { container } from "@medusajs/framework"

class VendorService extends MedusaService({
    Vendor,
}) {

    getScopeQuery() {
        const query = container.resolve(ContainerRegistrationKeys.QUERY)

        return query.graph;
    }

    async isValidVendor(vendorId: string) {
        const query = await this.getScopeQuery()

        const { data } = await query({
            entity: "vendor",
            fields: ["id"],
            filters: {
                id: vendorId
            }
        })

        if (data.length < 1) {
            throw new MedusaError(MedusaErrorTypes.NOT_FOUND, "Vendor not found!")
        }
    }

    async getListVendor({ skip = 0, take = 10, name }: { skip?: number; take?: number; name?: string }) {
        try {
            const query = this.getScopeQuery()
        const { data, metadata } = await query({
            entity: "vendor",
            fields: ["id", "handle", "name", "logo", "address", "email", "phone", "tax_code", "metadata"],
            filters: name
                ? {
                    name: {
                        $like: `%${name}%`, // search theo name (contains)
                    },
                }
                : undefined,
            pagination: {
                skip,
                take,
                order: { name: "ASC" }, // nếu muốn sort theo name
            },
        })

        return {
            status: "success",
            data: data,
            count: metadata?.count,
            limit: metadata?.take,
            offset: metadata?.skip,
            message: "Get list vendor successfully",
        }
        } catch (error) {
            return {
                status: "error",
                message: "Get list vendor failed",
                error,
            }
        }
    }
    async getVendorInf(vendorId: string, extraFields: string[] = []) {
        try{
        const query = this.getScopeQuery()

        const BASE_VENDOR_FIELDS = [
            "*",
            "sales_channels.*",
            "stock_locations.*",
        ]
        const fields = [...BASE_VENDOR_FIELDS, ...extraFields]


        const { data } = await query({
            entity: "vendor",
            fields,
            filters: {
                id: vendorId
            }
        })

        return {
            status: "success",
            data: data?.[0],
            message: "Get vendor info successfully",
        }
        } catch (error) {
            return {
                status: "error",
                message: "Get vendor info failed",
                error,
            }
        }
    }

    async getVendorProductCategories(vendorId: string) {
        const fields = ["*", "product_categories.*"]
        return await this.getVendorInf(vendorId, fields)
    }

    async getVendorProductCollection(vendorId: string) {
        const fields = ["*", "product_collections.*"]
        return await this.getVendorInf(vendorId, fields)
    }

    async getVendorStockLocations(vendorId: string) {
        const fields = ["*", "stock_locations.*"]
        return await this.getVendorInf(vendorId, fields)
    }

    async getVendorProductOrders(vendorId: string) {
        const fields = ["*", "orders.*"]
        return await this.getVendorInf(vendorId, fields)
    }


    async getVendorProductTags(vendorId: string) {
        const fields = ["*", "product_tags.*"]
        return await this.getVendorInf(vendorId, fields)
    }

    async getVendorProductTypes(vendorId: string) {
        const fields = ["*", "product_types.*"]
        return await this.getVendorInf(vendorId, fields)
    }

    async getVendorSalesChannels(vendorId: string) {
        const fields = ["sales_channels.id", "sales_channels.name", "sales_channels.description", "sales_channels.is_disabled", "sales_channels.metadata"]
        return await this.getVendorInf(vendorId, fields)
    }

    async createVendor(data: {
        name: string
        handle?: string
        email: string
        logo?: string
        phone?: string
        address?: string
        tax_code?: string
        metadata?: Record<string, any>
    }) {
        try {
            // Validate required fields
            if (!data.name || !data.email) {
                throw new MedusaError(
                    MedusaErrorTypes.INVALID_DATA,
                    "Name and email are required"
                )
            }

            // Auto-generate handle if not provided
            if (!data.handle) {
                const slug = data.name
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/^-+|-+$/g, '')
                const timestamp = Date.now()
                data.handle = `${slug}-${timestamp}`
            }

            // Create vendor
            const vendor = await this.createVendors({
                name: data.name,
                handle: data.handle,
                email: data.email,
                logo: data.logo || null,
                phone: data.phone || null,
                address: data.address || null,
                tax_code: data.tax_code || null,
                metadata: data.metadata || {},
            })

            return {
                status: "success",
                data: vendor,
                message: "Vendor created successfully",
            }
        } catch (error) {
            return {
                status: "error",
                message: error instanceof MedusaError ? error.message : "Failed to create vendor",
                error,
            }
        }
    }

}

export default VendorService