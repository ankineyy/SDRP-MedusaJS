import { container, MedusaRequest } from "@medusajs/framework";
import { ContainerRegistrationKeys, MedusaService } from "@medusajs/framework/utils";
import { getVariantAvailability } from "@medusajs/framework/utils";


class OrderCustomService extends MedusaService({}) {

    getScopeQuery() {
        const query = container.resolve(ContainerRegistrationKeys.QUERY);

        return query.graph;
    }

    async getListOrder(salesChannelId: string, offset: number, limit: number) {
        const { data, metadata } = await this.getScopeQuery()({
            entity: "order",
            fields: ["id", "display_id"],
            filters: {
                sales_channel_id: salesChannelId,
                status: "draft",
            },
            pagination: {
                take: limit,
                skip: offset,
            }
        });

        return {
            data,
            count: metadata?.count,
            limit: metadata?.take,
            offset: metadata?.skip,
        };

    }
}

export default OrderCustomService;   