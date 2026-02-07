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

    // Helper method to generate handle from name
    private generateHandle(name: string): string {
        const slug = name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
        const timestamp = Date.now();
        return `${slug}-${timestamp}`;
    }

    async getListVendor({ skip = 0, take = 10, name }: { skip?: number; take?: number; name?: string; }) {
        try {
            const query = this.getScopeQuery();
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


            const { data } = await query({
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

    async getVendorProductCategories(vendorId: string, { skip = 0, take = 10, name }: { skip?: number; take?: number; name?: string; } = {}) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        // Nếu có tìm kiếm theo name, query product_category trước
        if (name) {
            const filterSub = {
                name: {
                    $like: `%${name}%`
                }
            };
            const { data: dataCategories } = await query({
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
        const { data, metadata } = await query({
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

    async getVendorProductCollection(vendorId: string, { skip = 0, take = 10, q }: { skip?: number; take?: number; q?: string; } = {}) {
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
            const { data: dataCollections } = await query({
                entity: "product_collection",
                fields: ["id"],
                filters: filterSub
            });
            const collectionIds = dataCollections.map((item: any) => item.id);
            filters.product_collection_id = {
                $in: collectionIds
            };
        }

        const { data, metadata } = await query({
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

    async getVendorStockLocations(vendorId: string, { skip = 0, take = 10, name }: { skip?: number; take?: number; name?: string; } = {}) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        // Nếu có tìm kiếm theo name, query stock_location trước
        if (name) {
            const filterSub = {
                name: {
                    $like: `%${name}%`
                }
            };
            const { data: dataLocations } = await query({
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
        const { data, metadata } = await query({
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

    async getVendorProductOrders(vendorId: string, { skip = 0, take = 10, query }: { skip?: number; take?: number; query?: string; } = {}) {
        const queryGraph = this.getScopeQuery();
        const fields = ["*", "order.*"];

        const filters: any = {
            vendor_id: vendorId
        };

        // Nếu có tìm kiếm theo display_id hoặc email, query order trước
        if (query) {
            const filterSub = {
                $or: [
                    { display_id: { $like: `%${query}%` } },
                    { email: { $like: `%${query}%` } }
                ]
            };
            const { data: dataOrders } = await queryGraph({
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
        const { data, metadata } = await queryGraph({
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


    async getVendorProductTags(vendorId: string, { skip = 0, take = 10, q }: { skip?: number; take?: number; q?: string; } = {}) {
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
            const { data: dataTags } = await query({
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
        const { data, metadata } = await query({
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

    async getVendorProductTypes(vendorId: string, { skip = 0, take = 10, q }: { skip?: number; take?: number; q?: string; } = {}) {
        const query = this.getScopeQuery();

        const filters: any = {
            vendor_id: vendorId
        };

        // Nếu có tìm kiếm theo name, query product_type trước
        if (q) {
            const filterSub = {
                value: {
                    $like: `%${q}%`
                }
            };
            const { data: dataTypes } = await query({
                entity: "product_type",
                fields: ["id"],
                filters: filterSub
            });
            const typeIds = dataTypes.map((item: any) => item.id);
            filters.product_type_id = {
                $in: typeIds
            };
        }

        // Query trên bảng trung gian (TODO: Cần biết tên bảng trung gian)
        const { data, metadata } = await query({
            entity: "vendor_product_type", // TODO: Thay bằng tên bảng trung gian thực tế
            fields: ["product_type.*"],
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
            message: "Get vendor product types successfully",
        };
    }

    async getVendorSalesChannels(vendorId: string, { skip = 0, take = 10, name }: { skip?: number; take?: number; name?: string; } = {}) {
        const query = this.getScopeQuery();

        const fields = ["sales_channel.*"];

        const filters: any = {
            vendor_id: vendorId
        };

        // Thêm filter theo sales_channels.name nếu có
        if (name) {
            const filterSub = {
                name: {
                    $like: `%${name}%`
                }
            };
            const { data: dataSalesChannels } = await query({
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
        const { data: dataVendor, metadata } = await query({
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
                data.handle = this.generateHandle(data.name);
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
                updateData.handle = this.generateHandle(data.name);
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

        const { data } = await query({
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

    async getVendorCustomerGroups(vendorId: string, { skip = 0, take = 10, q }: { skip?: number; take?: number; q?: string; } = {}) {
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
            const { data: dataTags } = await query({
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
        const { data, metadata } = await query({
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

}

export default VendorService;