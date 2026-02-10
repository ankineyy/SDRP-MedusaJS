import { container, MedusaRequest } from "@medusajs/framework";
import { MedusaService } from "@medusajs/framework/utils";
import { addDraftOrderPromotionWorkflow, cancelDraftOrderEditWorkflow, removeDraftOrderPromotionsWorkflow } from "@medusajs/medusa/core-flows";
import { checkValidPromotionWorkflow } from "../../workflows";

class PromotionCustomService extends MedusaService({}) {

    async getAvailablePromotions(vendorId: string, orderId: string, userId: string, req: MedusaRequest) {
        const query = container.resolve("query");

        const { data } = await query.graph({
            entity: "vendor_promotion",
            fields: ["promotion.*", "promotion.application_method.*"],
            filters: {
                vendor_id: vendorId,
            },
        });

        const activePromotions = data.filter(
            (item: any) => item.promotion?.status === "active"
        );

        if (activePromotions.length === 0) {
            return {
                status: "success",
                message: "Available promotions",
                data: [],
            };
        }

        const result: any[] = [];
        const errors: any[] = [];

        for (const promotion of activePromotions) {
            if (!promotion.promotion) continue;

            const promotionCode = promotion.promotion.code;
            try {
                const promotionResult = await checkValidPromotionWorkflow(req.scope).run({
                    input: {
                        order_id: orderId,
                        promo_code: promotionCode,
                        user_id: userId,
                    },
                });

                // result.push(promotion.promotion);

                result.push({
                    success: promotionResult.result,
                    failed: promotionResult.errors,
                });

            } catch (error) {
                await cancelDraftOrderEditWorkflow(req.scope).run({
                    input: {
                        order_id: orderId,
                    },
                });
                errors.push(error);
            }
        }

        return {
            status: "success",
            message: "Available promotions",
            data: result
        };
    }

}

export default PromotionCustomService;   