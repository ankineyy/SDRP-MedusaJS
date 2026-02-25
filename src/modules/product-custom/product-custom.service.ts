import { container, MedusaRequest } from "@medusajs/framework";
import { ContainerRegistrationKeys, MedusaError, MedusaErrorTypes, MedusaService, QueryContext } from "@medusajs/framework/utils";

class ProductCustomService extends MedusaService({}) {

    getScopeQuery() {
        const query = container.resolve(ContainerRegistrationKeys.QUERY);

        return query;
    }

    async checkVendorProduct(productId: string, vendorId: string) {
        const query = this.getScopeQuery();

        const { data } = await query.graph({
            entity: "vendor_product",
            fields: ["*"],
            filters: {
                vendor_id: vendorId,
                product_id: productId
            }
        });

        if (data.length < 1) {
            throw new MedusaError(MedusaErrorTypes.NOT_FOUND, "Vendor product not found");
        }

        return data[0];
    }

    async getDetailProduct(productId: string) {
        const query = this.getScopeQuery();

        const { data } = await query.graph({
            entity: "product",
            fields: ["*", "variants.*", "variants.inventory_items.*", "variants.inventory_items.inventory.*", "variants.inventory_items.inventory.location_levels.*", "variants.prices.*", "variants.options.*", "variants.calculated_price.*"],
            filters: {
                id: productId
            },
            context: {
                variants: {
                    calculated_price: QueryContext({
                        currency_code: "vnd",
                    }),
                },
            },

        });


        return {
            status: "success",
            message: "Detail product",
            data: data[0]
        };
    }
}

export default ProductCustomService;   