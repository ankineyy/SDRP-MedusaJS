import { ContainerRegistrationKeys, InjectTransactionManager, MedusaContext, MedusaError, MedusaErrorTypes, MedusaService } from "@medusajs/framework/utils";
import Vendor from "./models/vendor";
import { container } from "@medusajs/framework";

class VendorService extends MedusaService({
    Vendor,
}) {

    getScopeQuery() {
        const query = container.resolve(ContainerRegistrationKeys.QUERY);

        return query.graph;
    }

    async isValidVendor(vendorId: string) {
        const query = await this.getScopeQuery();

        const { data } = await query({
            entity: "vendor",
            fields: ["id"],
            filters: {
                id: vendorId
            }
        });

        if (data.length < 1) {
            throw new MedusaError(MedusaErrorTypes.NOT_FOUND, "Vendor not found!");
        }
    }

    async getVendorInf(vendorId: string, extraFields: string[] = []) {
        const query = this.getScopeQuery();

        const BASE_VENDOR_FIELDS = [
            "id",
            "handle",
            "name",
            "logo",
            "address",
            "email",
            "phone",
            "tax_code",
            "meadata",
        ];
        const fields = [...BASE_VENDOR_FIELDS, ...extraFields];


        const { data } = await query({
            entity: "vendor",
            fields,
            filters: {
                id: vendorId
            }
        });

        return data[0];
    }

    async getVendorProductCategories(entity: string, vendorId: string, page: number, limit: number) {
        const query = this.getScopeQuery();

        const skip = (page - 1) * limit;

        const { data, metadata } = await query({
            entity,
            fields: [
                "product_category.id",
                "product_category.name",
                "product_category.handle",
                "product_category.is_active",
                "product_category.rank",
                "product_category.metadata",
                "product_category.category_children.id",
                "product_category.category_children.name",
                "product_category.category_children.handle",
                "product_category.category_children.is_active",
                "product_category.category_children.rank",
                "product_category.category_children.metadata"

            ],
            filters: {
                vendor_id: vendorId,
            },
            pagination: {
                take: limit,
                skip,
            },
        });

        const result = data?.map((category) => {
            const { product_category_id, ...res } = category;
            return res;
        });

        return {
            items: result,
            paginations: {
                page,
                limit,
                total: metadata?.count
            }
        };
    }

    async getVendorProductCollection(vendorId: string) {
        const fields = ["*", "product_collections.*"];
        return await this.getVendorInf(vendorId, fields);
    }

    async getVendorStockLocations(vendorId: string) {
        const fields = ["stock_locations.id", "stock_locations.name", "stock_locations.metadata", "stock_locations.address_id"];
        return await this.getVendorInf(vendorId, fields);
    }

    async getVendorProductOrders(vendorId: string) {
        const fields = ["*", "orders.*"];
        return await this.getVendorInf(vendorId, fields);
    }


    async getVendorProductTags(vendorId: string) {
        const fields = ["*", "product_tags.*"];
        return await this.getVendorInf(vendorId, fields);
    }

    async getVendorProductTypes(vendorId: string) {
        const fields = ["*", "product_types.*"];
        return await this.getVendorInf(vendorId, fields);
    }

    async getVendorSalesChannels(vendorId: string) {
        const fields = ["sales_channels.id", "sales_channels.name", "sales_channels.description", "sales_channels.is_disabled", "sales_channels.metadata"];
        return await this.getVendorInf(vendorId, fields);
    }
}

export default VendorService;