import { container, MedusaRequest } from "@medusajs/framework";
import { MedusaService } from "@medusajs/framework/utils";
import { getVariantAvailability } from "@medusajs/framework/utils";


class VariantCustomService extends MedusaService({}) {

    async getVariantAvailability(salesChannelId: string, variantId: string) {
        const query = container.resolve("query");

        const data = await getVariantAvailability(query, {
            variant_ids: [variantId],
            sales_channel_id: salesChannelId,
        });

        return data;

    }
}

export default VariantCustomService;   