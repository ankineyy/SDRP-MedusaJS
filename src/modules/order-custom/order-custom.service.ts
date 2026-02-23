import { container, MedusaRequest } from "@medusajs/framework";
import { ContainerRegistrationKeys, MedusaService } from "@medusajs/framework/utils";
import { OrderDiscountType } from "../../enums/order.enum";
import { Order } from "../../../.medusa/types/query-entry-points";



type OrderCustom = Order & {
    discount?: number;
    sub_total?: number;
};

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

    async getOrderDetail(orderId: string) {
        const { data } = await this.getScopeQuery()({
            entity: "order",
            fields: [
                "id",
                "display_id",
                "custom_display_id",
                "status",
                "version",
                "email",
                "region_id",
                "total",
                "created_at",
                "updated_at",
                "customer_id",
                "payment_status",
                "fulfillment_status",
                "metadata",
                "items.*",
                "summary.*",
                "shipping_methods.*",
                "fulfillments.*",
                "payment_collections.*",
            ],
            filters: {
                id: orderId
            },
        },
            {
                throwIfKeyNotFound: true
            });


        const order: OrderCustom = data[0];

        const discount_type = order?.metadata?.discount_type;

        const discount_value = Number(order?.metadata?.discount_value);

        order.discount = 0;

        order.sub_total = order.total;

        if (discount_type && discount_value) {
            if (discount_type === OrderDiscountType.PERCENT) {
                order.discount = order.total * discount_value / 100;
            } else if (discount_type === OrderDiscountType.FIXED) {
                order.discount = discount_value;
            }
        }

        order.sub_total = order.total - order.discount;

        return order;

    }
}

export default OrderCustomService;   