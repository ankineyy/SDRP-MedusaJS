import { container, MedusaRequest } from "@medusajs/framework";
import { ContainerRegistrationKeys, MedusaService } from "@medusajs/framework/utils";
import { getVariantAvailability } from "@medusajs/framework/utils";


class VariantCustomService extends MedusaService({}) {

    getScopeQuery() {
        const query = container.resolve(ContainerRegistrationKeys.QUERY);

        return query;
    }

    async getVariantAvailability(salesChannelId: string, variantId: string) {
        const query = container.resolve("query");

        const data = await getVariantAvailability(query, {
            variant_ids: [variantId],
            sales_channel_id: salesChannelId,
        });

        return data;
    }

    async existingVariant(variantId: string) {
        const query = this.getScopeQuery();

        const { data } = await query.graph({
            entity: "product_variant",
            fields: ["id"],
            filters: {
                id: variantId
            }
        },
            {
                throwIfKeyNotFound: true
            });

        return data[0];
    }

    async getDetailProductVariant(Iitem: string) {
        const query = this.getScopeQuery();

        const { data: inventory_item } = await query.graph({
            entity: "product_variant_inventory_item",
            fields: ["variant_id"],
            filters: {
                inventory_item_id: Iitem
            },
        }, {
            throwIfKeyNotFound: true
        });

        const variantId = inventory_item[0].variant_id;

        const { data } = await query.graph({
            entity: "product_variant",
            fields: ["*", "product.*", "product.type.*"],
            filters: {
                id: variantId
            }
        },
            {
                throwIfKeyNotFound: true
            });

        return {
            status: "success",
            message: "Detail variant product",
            data: data[0]
        };
    }

    async getInventoryVariant(productId: string, locationId: string) {
        const query = this.getScopeQuery();

        const { data } = await query.graph({
            entity: "product",
            fields: ["id", "variants.*", "variants.inventory_items.*"],
            filters: {
                id: productId,
            }
        }, {
            throwIfKeyNotFound: true
        });

        return {
            status: "success",
            message: "Inventory variant",
            data: data,
        };
    }
}

export default VariantCustomService;   