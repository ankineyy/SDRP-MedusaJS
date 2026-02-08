import { MedusaError, MedusaErrorTypes, MedusaService, ContainerRegistrationKeys } from "@medusajs/framework/utils"
import GoodsReceipt from "./models/goods-receipt"
import { GoodsReceiptType } from "../../enums/model.enum"
import { container } from "@medusajs/framework"
class GoodsReceiptService extends MedusaService({
    GoodsReceipt,
}) {
 
      getScopeQuery() {
            const query = container.resolve(ContainerRegistrationKeys.QUERY);
    
            return query.graph;
        }
    async create(data: {
        title: string,
        code: string,
        type: GoodsReceiptType,
        content: any,
        created_by: string,
        variant_id: string,
        metadata: any,
        vendor_id: string,
    }): Promise< {status: string, data: any, message: string, error?: any }> {
        try {
            if (!data.variant_id || !data.created_by || !data.title || !data.type || !data.vendor_id)  {
                            throw new MedusaError(
                                MedusaErrorTypes.INVALID_DATA,
                                "Variant id, created by, title and type are required"
                            );
                        }
            const generateHandle = (title: string) => {
                return title.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now()
            }
        const goodsReceipt = await this.createGoodsReceipts({
            title: data.title,
            code: generateHandle(data.title),
            type: data.type,
            content: data.content,
            created_by: data.created_by,
            variant_id: data.variant_id,
            metadata: data.metadata,
            vendor_id: data.vendor_id,
        })
        
        return {
            status: "success",
            data: goodsReceipt,
            message: "Goods receipt created successfully",
        };
        } catch (error) {
            return {
                status: "error",
                message: "Goods receipt created failed",
                data: null,
                error,
            };
        }
    }

    //get list goods receipt
    async getListGoodsReceipt({ skip = 0, take = 10, q, filters }: { skip?: number; take?: number; q?: string; filters?: { created_by?: string, vendor_id?: string, type?: GoodsReceiptType } }) {
        try {
            const query = this.getScopeQuery();
            
            const queryFilters: any = {}
            
            if (q) {
                queryFilters.title = { $like: `%${q}%` }
            }

            if (filters) {
                if (filters.created_by) {
                    queryFilters.created_by = filters.created_by
                }
                if (filters.vendor_id) {
                    queryFilters.vendor_id = filters.vendor_id
                }
                if (filters.type) {
                    queryFilters.type = filters.type
                }
            }

            const { data, metadata } = await query({
                entity: "goods_receipt",
                fields: ["id", "title", "code", "type", "created_by", "variant_id", "metadata", "vendor_id"],
                filters: queryFilters,
                pagination: {
                    skip,
                    take,
                    order: { created_at: "DESC" },
                },
            });

            return {
                status: "success",
                data: data,
                pagination: {
                    count: metadata?.count,
                    limit: metadata?.take,
                    offset: metadata?.skip,
                },
                message: "Get list goods receipt successfully",
            };
        } catch (error) {
            return {
                status: "error",
                message: "Get list goods receipt failed",
                error,
            };
        }
    }

    //update goods receipt
    async update(id: string, data: { title?: string, type?: GoodsReceiptType, content?: any, metadata?: any, vendor_id?: string }) {
        try {
            const goodsReceipt = await this.updateGoodsReceipts({id, ...data})
            return {
                status: "success",
                data: goodsReceipt,
                message: "Goods receipt updated successfully",
            };
        } catch (error) {
            return {
                status: "error",
                message: "Goods receipt updated failed",
                error,
            };
        }
    }

    //get one goods receipt
    async getOneGoodsReceipt(id: string) {
        try {
            const goodsReceipt = await this.retrieveGoodsReceipt(id)
            return {
                status: "success",
                data: goodsReceipt,
                message: "Get one goods receipt successfully",
            };
        } catch (error) {
            return {
                status: "error",
                message: "Get one goods receipt failed",
                error,
            };
        }
    }

}

export default GoodsReceiptService