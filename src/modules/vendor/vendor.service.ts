import { ContainerRegistrationKeys, InjectTransactionManager, MedusaContext, MedusaError, MedusaErrorTypes, MedusaService } from "@medusajs/framework/utils";
import Vendor from "./models/vendor";
import { container } from "@medusajs/framework";
import { queryDTO } from "../../utils/query";
import { z } from "@medusajs/framework/zod";
import { generateHandle } from "../../utils";
class VendorService extends MedusaService({
    Vendor,
}) {

    getScopeQuery() {
        const query = container.resolve(ContainerRegistrationKeys.QUERY);

        return query;
    }

    async isValidVendor(vendorId: string) {
        const query = await this.getScopeQuery();

        const { data } = await query.graph({
            entity: "vendor",
            fields: ["id", "user.id"],
            filters: {
                id: vendorId
            }
        });

        if (data.length < 1) {
            throw new MedusaError(MedusaErrorTypes.NOT_FOUND, "Vendor not found!");
        }
        return {
            vendor: data[0],
            user: data[0].user
        };
    }

    async getListVendor(query: z.infer<typeof queryDTO>) {
        try {
            const { q, skip, take } = query;

            const { data, metadata } = await this.getScopeQuery().graph({
                entity: "vendor",
                fields: ["id", "handle", "name", "logo", "address", "email", "phone", "tax_code", "metadata"],
                filters: q
                    ? {
                        name: {
                            $like: `%${q}%`,
                        },
                    }
                    : undefined,
                pagination: {
                    skip,
                    take,
                    // @ts-ignore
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
                message: "Get list vendor successfully",
            };
        } catch (error) {
            return {
                status: "error",
                message: "Get list vendor failed",
                error,
            };
        }
    }

    async getVendorInf(vendorId: string, extraFields: string[] = []) {
        try {
            const query = this.getScopeQuery();

            const BASE_VENDOR_FIELDS = [
                "*",
                "sales_channels.*",
                "stock_locations.*",
                "user.*"
            ];
            const fields = [...BASE_VENDOR_FIELDS, ...extraFields];


            const { data } = await query.graph({
                entity: "vendor",
                fields,
                filters: {
                    id: vendorId
                }
            });

            return {
                status: "success",
                data: data?.[0],
                message: "Get vendor info successfully",
            };
        } catch (error) {
            return {
                status: "error",
                message: "Get vendor info failed",
                error,
            };
        }
    }

    async getVendorProductCategories(vendorId: string, { skip = 0, take = 10, q }: z.infer<typeof queryDTO>) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        // Nếu có tìm kiếm theo name, query product_category trước
        if (q) {
            const filterSub = {
                name: {
                    $like: `%${q}%`
                }
            };
            const { data: dataCategories } = await query.graph({
                entity: "product_category",
                fields: ["id"],
                filters: filterSub
            });
            // Lấy IDs và filter trong junction table
            const categoryIds = dataCategories.map((item: any) => item.id);
            filters.product_category_id = {
                $in: categoryIds
            };
        }

        // Query trên bảng trung gian (TODO: Cần biết tên bảng trung gian)
        const { data, metadata } = await query.graph({
            entity: "vendor_product_category", // TODO: Thay bằng tên bảng trung gian thực tế
            fields: ["product_category.id", "product_category.name", "product_category.desciption", "product_category.handle", "product_category.is_active", "product_category.is_internal", "product_category.rank",
                "product_category.metadata", "product_category.parent_category_id", "product_category.category_children.*"],
            filters,
            pagination: {
                skip,
                take,
                order: { created_at: "DESC" }
            }
        });

        return {
            status: "success",
            data: data,
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor product categories successfully",
        };
    }

    async getVendorProductCollection(vendorId: string, { skip = 0, take = 10, q }: z.infer<typeof queryDTO>) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        if (q) {
            const filterSub = {
                title: {
                    $like: `%${q}%`
                }
            };
            const { data: dataCollections } = await query.graph({
                entity: "product_collection",
                fields: ["id"],
                filters: filterSub
            });
            const collectionIds = dataCollections.map((item: any) => item.id);
            filters.product_collection_id = {
                $in: collectionIds
            };
        }

        const { data, metadata } = await query.graph({
            entity: "vendor_product_collection",
            fields: ["product_collection.id", "product_collection.title", "product_collection.handle", "product_collection.meatadata", "product_collection.products.id"],
            filters,
            pagination: {
                skip,
                take,
                order: { created_at: "DESC" }
            }
        });

        return {
            status: "success",
            data: data,
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor product collections successfully",
        };
    }

    async getVendorStockLocations(vendorId: string, { skip = 0, take = 10, q }: z.infer<typeof queryDTO>) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        // Nếu có tìm kiếm theo name, query stock_location trước
        if (q) {
            const filterSub = {
                name: {
                    $like: `%${q}%`
                }
            };
            const { data: dataLocations } = await query.graph({
                entity: "stock_location",
                fields: ["id"],
                filters: filterSub
            });
            const locationIds = dataLocations.map((item: any) => item.id);
            filters.stock_location_id = {
                $in: locationIds
            };
        }

        // Query trên bảng trung gian (TODO: Cần biết tên bảng trung gian)
        const { data, metadata } = await query.graph({
            entity: "vendor_stock_location",
            fields: ["stock_location.*", "stock_location.address.*"],
            filters,
            pagination: {
                skip,
                take,
                order: { created_at: "DESC" }
            }
        });

        return {
            status: "success",
            data: data,
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor stock locations successfully",
        };
    }

    async getVendorProductOrders(vendorId: string, { skip = 0, take = 10, q }: z.infer<typeof queryDTO>) {
        const queryGraph = this.getScopeQuery();
        const fields = ["*", "order.*"];

        const filters: any = {
            vendor_id: vendorId
        };

        // Nếu có tìm kiếm theo display_id hoặc email, query order trước
        if (q) {
            const filterSub = {
                $or: [
                    { display_id: { $like: `%${q}%` } },
                    { email: { $like: `%${q}%` } }
                ]
            };
            const { data: dataOrders } = await queryGraph.graph({
                entity: "order",
                fields: ["id"],
                filters: filterSub
            });
            const orderIds = dataOrders.map((item: any) => item.id);
            filters.order_id = {
                $in: orderIds
            };
        }

        // Query trên bảng trung gian (TODO: Cần biết tên bảng trung gian)
        const { data, metadata } = await queryGraph.graph({
            entity: "vendor_order", // TODO: Thay bằng tên bảng trung gian thực tế
            fields,
            filters,
            pagination: {
                skip,
                take,
                order: { created_at: "DESC" }
            }
        });

        return {
            status: "success",
            data: data[0]?.order || [],
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor product orders successfully",
        };
    }


    async getVendorProductTags(vendorId: string, { skip = 0, take = 10, q }: z.infer<typeof queryDTO>) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        // Nếu có tìm kiếm theo value, query product_tag trước
        if (q) {
            const filterSub = {
                value: {
                    $like: `%${q}%`
                }
            };
            const { data: dataTags } = await query.graph({
                entity: "product_tag",
                fields: ["id"],
                filters: filterSub
            });
            const tagIds = dataTags.map((item: any) => item.id);
            filters.product_tag_id = {
                $in: tagIds
            };
        }

        // Query trên bảng trung gian (TODO: Cần biết tên bảng trung gian)
        const { data, metadata } = await query.graph({
            entity: "vendor_product_tag", // TODO: Thay bằng tên bảng trung gian thực tế
            fields: ["product_tag.*"],
            filters,
            pagination: {
                skip,
                take,
                order: { created_at: "DESC" }
            }
        });

        return {
            status: "success",
            data: data,
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor product tags successfully",
        };
    }

    async getVendorProductTypes(vendorId: string, { skip = 0, take = 10, q }: z.infer<typeof queryDTO>) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        if (q) {
            const filterSub = {
                value: {
                    $like: `%${q}%`
                }
            };
            const { data: dataTypes } = await query.graph({
                entity: "product_type",
                fields: ["id"],
                filters: filterSub
            });
            const typeIds = dataTypes.map((item: any) => item.id);

            if (typeIds.length === 0) {
                return {
                    status: "success",
                    data: [],
                    pagination: { count: 0, limit: take, offset: skip },
                    message: "Get vendor product types successfully",
                };
            }

            filters.product_type_id = { $in: typeIds };
        }

        const { data, metadata } = await query.graph({
            entity: "vendor_product_type",
            fields: ["product_type.*"],
            filters,
            pagination: {
                skip,
                take,
                order: { created_at: "DESC" }
            }
        });

        const pageTypeIds = data.map((row: any) => row.product_type?.id).filter(Boolean);

        if (pageTypeIds.length === 0) {
            return {
                status: "success",
                data,
                pagination: {
                    count: metadata?.count ?? 0,
                    limit: metadata?.take ?? take,
                    offset: metadata?.skip ?? skip,
                },
                message: "Get vendor product types successfully",
            };
        }

        const { data: products } = await query.graph({
            entity: "product",
            fields: ["id", "type_id"],
            filters: {
                type_id: { $in: pageTypeIds },
            },
        });

        const countMap = new Map<string, number>();
        for (const p of products) {
            const key = String(p.type_id);
            countMap.set(key, (countMap.get(key) ?? 0) + 1);
        }

        const enriched = data.map((row: any) => {
            const typeId = row.product_type?.id;
            return {
                ...row,
                product_type: {
                    ...row.product_type,
                    product_count: typeId ? (countMap.get(String(typeId)) ?? 0) : 0,
                },
            };
        });

        return {
            status: "success",
            data: enriched,
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor product types successfully",
        };
    }

    async getVendorSalesChannels(vendorId: string, { skip = 0, take = 10, q }: z.infer<typeof queryDTO>) {
        const query = this.getScopeQuery();

        const fields = ["sales_channel.*"];

        const filters: any = {
            vendor_id: vendorId
        };

        // Thêm filter theo sales_channels.name nếu có
        if (q) {
            const filterSub = {
                name: {
                    $like: `%${q}%`
                }
            };
            const { data: dataSalesChannels } = await query.graph({
                entity: "sales_channel",
                fields: ["id"],
                filters: filterSub
            });
            //then get these dataSalesChannels to find it in vendor_sales_channel, check are them belong to vendor_id
            const salesChannelIds = dataSalesChannels.map((item: any) => item.id);
            filters.sales_channel_id = {
                $in: salesChannelIds
            };
        }
        const { data: dataVendor, metadata } = await query.graph({
            entity: "vendor_sales_channel",
            fields,
            filters,
            pagination: {
                skip,
                take,
                order: { created_at: "DESC" }
            }
        });

        return {
            status: "success",
            data: dataVendor,
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor sales channels successfully",
        };

    }

    async createVendor(data: {
        name: string;
        handle?: string;
        email: string;
        logo?: string;
        phone?: string;
        address?: string;
        tax_code?: string;
        metadata?: Record<string, any>;
    }) {
        try {
            // Validate required fields
            if (!data.name || !data.email) {
                throw new MedusaError(
                    MedusaErrorTypes.INVALID_DATA,
                    "Name and email are required"
                );
            }

            // Auto-generate handle if not provided
            if (!data.handle) {
                data.handle = generateHandle(data.name);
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
            });

            return {
                status: "success",
                data: vendor,
                message: "Vendor created successfully",
            };
        } catch (error) {
            return {
                status: "error",
                message: error instanceof MedusaError ? error.message : "Failed to create vendor",
                error,
            };
        }
    }

    async updateVendor(vendorId: string, data: {
        name?: string;
        phone?: string;
        tax_code?: string;
        logo?: string;
    }) {
        try {
            // Validate vendor exists
            await this.isValidVendor(vendorId);

            // Prepare update data
            const updateData: any = {};
            if (data.name !== undefined) {
                updateData.name = data.name;
                // Auto-regenerate handle when name changes
                updateData.handle = generateHandle(data.name);
            }
            if (data.phone !== undefined) updateData.phone = data.phone || null;
            if (data.tax_code !== undefined) updateData.tax_code = data.tax_code || null;
            if (data.logo !== undefined) updateData.logo = data.logo || null;

            // Update vendor
            const vendor = await this.updateVendors({
                id: vendorId,
                ...updateData
            });

            return {
                status: "success",
                data: vendor,
                message: "Vendor updated successfully",
            };
        } catch (error) {
            return {
                status: "error",
                message: error instanceof MedusaError ? error.message : "Failed to update vendor",
                error,
            };
        }
    }

    async isVendorOrder(vendorId: string, orderId: string) {
        const query = this.getScopeQuery();

        const { data } = await query.graph({
            entity: "vendor_order",
            fields: ["id"],
            filters: {
                order_id: orderId,
                vendor_id: vendorId
            }
        });

        if (data.length < 1) {
            throw new MedusaError(
                MedusaErrorTypes.NOT_FOUND,
                "Vendor order not found"
            );
        }
    }

    async getVendorCustomerGroups(vendorId: string, { skip = 0, take = 10, q }: z.infer<typeof queryDTO>) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        // Nếu có tìm kiếm theo value, query product_tag trước
        if (q) {
            const filterSub = {
                name: {
                    $like: `%${q}%`
                }
            };
            const { data: dataTags } = await query.graph({
                entity: "customer_group",
                fields: ["id"],
                filters: filterSub
            });
            const tagIds = dataTags.map((item: any) => item.id);
            filters.product_tag_id = {
                $in: tagIds
            };
        }

        // Query trên bảng trung gian (TODO: Cần biết tên bảng trung gian)
        const { data, metadata } = await query.graph({
            entity: "vendor_customer_group", // TODO: Thay bằng tên bảng trung gian thực tế
            fields: ["customer_group.*"],
            filters,
            pagination: {
                skip,
                take,
                order: { created_at: "DESC" }
            }
        });

        return {
            status: "success",
            data: data,
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor product tags successfully",
        };
    }

    async getVendorCustomers(
        vendorId: string,
        { skip = 0, take = 10, q, created_at, updated_at, groups }: z.infer<typeof queryDTO>
    ) {
        const query = this.getScopeQuery();

        const filters: any = { vendor_id: vendorId };
        const order_by: Record<string, any> = {};

        if (created_at) order_by.created_at = created_at;
        if (updated_at) order_by.updated_at = updated_at;

        let idsFromQ: string[] | undefined;
        let idsFromGroups: string[] | undefined;

        // ✅ 1) Search theo q -> lấy danh sách customerIds
        if (q) {
            const filterSub = {
                $or: [
                    { first_name: { $like: `%${q}%` } },
                    { last_name: { $like: `%${q}%` } },
                    { email: { $like: `%${q}%` } },
                ],
            };

            const { data: dataCustomers } = await query.graph({
                entity: "customer",
                fields: ["id"],
                filters: filterSub,
            });

            idsFromQ = dataCustomers.map((x: any) => x.id);
        }

        // ✅ 2) Filter theo groups -> flatten customers[].id
        if (groups?.length) {
            const { data: dataGroups } = await query.graph({
                entity: "customer_group",
                fields: ["customers.id"],
                filters: { id: { $in: groups } },
            });

            // dataGroups: [{ customers: [{id}, {id}] }, ...]
            idsFromGroups = dataGroups
                .flatMap((g: any) => g.customers ?? [])
                .map((c: any) => c.id);

            // optional: unique
            idsFromGroups = Array.from(new Set(idsFromGroups));
        }

        // ✅ 3) Merge điều kiện customer_id (q + groups)
        if (idsFromQ || idsFromGroups) {
            let finalIds: string[];

            if (idsFromQ && idsFromGroups) {
                // ✅ giao nhau nếu muốn filter đúng kỳ vọng
                const setG = new Set(idsFromGroups);
                finalIds = idsFromQ.filter((id) => setG.has(id));
            } else {
                finalIds = (idsFromQ ?? idsFromGroups)!;
            }

            // ✅ nếu giao nhau ra rỗng thì trả nhanh (đỡ query vendor_customer)
            if (finalIds.length === 0) {
                return {
                    status: "success",
                    data: [],
                    pagination: { count: 0, limit: take, offset: skip },
                    message: "Get vendor customers successfully",
                };
            }

            filters.customer_id = { $in: finalIds };
        }

        // ✅ 4) Fix default order (đừng dùng order_by ? order_by : ...)
        const order =
            Object.keys(order_by).length > 0 ? order_by : { created_at: "DESC" };

        const { data: dataVendor, metadata } = await query.graph({
            entity: "vendor_customer",
            fields: ["customer.*", "customer.groups.id", "customer.groups.name"],
            filters,
            pagination: { skip, take, order },
        });

        return {
            status: "success",
            data: dataVendor,
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor customers successfully",
        };
    }


    async getVendorPromotions(vendorId: string, { skip = 0, take = 10, q }: z.infer<typeof queryDTO>) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        if (q) {
            const filterSub = {
                code: {
                    $like: `%${q}%`
                }
            };

            const { data: dataCustomers } = await query.graph({
                entity: "promotion",
                fields: ["id", "code"],
                filters: filterSub
            });
            const customerIds = dataCustomers.map((item: any) => item.id);
            filters.promotion_id = {
                $in: customerIds
            };
        }

        const { data: dataVendor, metadata } = await query.graph({
            entity: "vendor_promotion",
            fields: ["promotion.*", "promotion.application_method.*"],
            filters,
            pagination: {
                skip,
                take,
                order: { created_at: "DESC" }
            }
        });


        return {
            status: "success",
            data: dataVendor,
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor promotions successfully",
        };

    }

    async getVendorCampaigns(vendorId: string, { skip = 0, take = 10, q }: z.infer<typeof queryDTO>) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        if (q) {
            const filterSub = {
                name: {
                    $like: `%${q}%`
                }
            };

            const { data: dataCustomers } = await query.graph({
                entity: "campaign",
                fields: ["id", "name"],
                filters: filterSub
            });
            const customerIds = dataCustomers.map((item: any) => item.id);
            filters.campaign_id = {
                $in: customerIds
            };
        }

        const { data: dataVendor, metadata } = await query.graph({
            entity: "vendor_campaign",
            fields: ["campaign.*", "campaign.budget.*"],
            filters,
            pagination: {
                skip,
                take,
                order: { created_at: "DESC" }
            }
        });


        return {
            status: "success",
            data: dataVendor,
            pagination: {
                count: metadata?.count,
                limit: metadata?.take,
                offset: metadata?.skip,
            },
            message: "Get vendor campaigns successfully",
        };

    }

}

export default VendorService;