// src/admin/routes/vendors/[vendorId]/page.tsx
import {
  Container,
  Heading,
  Badge,
  Text,
  DropdownMenu,
  Button,
  Drawer,
  Input,
  Copy,
  Select,
  Label,
  Skeleton,
} from "@medusajs/ui";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { sdk } from "../../../lib/sdk";
import { defineRouteConfig } from "@medusajs/admin-sdk";
import {
  EllipsisHorizontal,
  Expand,
  InformationCircle,
  PencilSquare,
  Photo,
  SquareGreenSolid,
  User,
  BuildingStorefront,
  ShoppingCart,
  GridList,
  BuildingTax,
} from "@medusajs/icons";
import { useState } from "react";
import { CreateVendorDrawer } from "../components/create-vendor-drawer";
import { LinkVendorAccountDrawer } from "../components/link-vendor-account-drawer";

const formatCurrencyVND = (
  amount: number | undefined | null,
  showUnit = true,
): string => {
  if (amount == null || typeof amount !== "number") return "-";
  const formattedAmount = amount.toLocaleString("vi-VN");
  return formattedAmount;
};

const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: "Chờ xử lý",
  completed: "Đã hoàn thành",
  draft: "Nháp",
  archived: "Lưu trữ",
  canceled: "Hủy",
  requires_action: "Cần xử lý",
};

const formatOrderStatus = (status: string) =>
  ORDER_STATUS_LABELS[status] ?? status;

const PRODUCT_STATUS_LABELS: Record<string, string> = {
  draft: "Nháp",
  proposed: "Chờ duyệt",
  published: "Công khai",
  rejected: "Bị từ chối",
};

const formatProductStatus = (status: string) =>
  PRODUCT_STATUS_LABELS[status] ?? status;

const EmptyState = ({ className = "" }: { className?: string }) => (
  <div
    className={`flex flex-col items-center justify-center py-12 px-6 ${className}`}
  >
    <InformationCircle className="text-ui-fg-muted mb-3 size-10" />
    <Text className="text-sm font-medium text-ui-fg-base mb-1">
      Không có bản ghi
    </Text>
    <Text className="text-xs text-ui-fg-muted">
      Không có bản ghi nào để hiển thị
    </Text>
  </div>
);

type SalesChannel = {
  id: string;
  name: string;
  description: string | null;
  is_disabled: boolean;
};

type StockLocation = {
  id: string;
  name: string;
  address: any;
};

type User = {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
};

type Vendor = {
  id: string;
  handle: string;
  name: string;
  logo: string | null;
  address: string;
  email: string;
  phone: string | null;
  tax_code: string | null;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  sales_channels?: SalesChannel[];
  stock_locations?: StockLocation[];
  user?: User;
};

type Product = {
  id: string;
  title: string;
  handle: string;
  status: string;
  thumbnail: string | null;
  collection?: {
    id: string;
    title: string;
  };
};

type StockLocationDetail = {
  id: string;
  name: string;
  address?: any;
  sales_channels?: SalesChannel[];
};

type StockLocationDetailResponse = {
  stock_location: StockLocationDetail;
};

type ProductsResponse = {
  products: Product[];
  count: number;
  offset: number;
  limit: number;
};

type OrderItem = {
  id: string;
  title?: string;
  thumbnail?: string | null;
  variant_sku?: string;
  variant_title?: string;
  unit_price?: number;
  quantity: number;
};

type Order = {
  id: string;
  display_id: number;
  status: string;
  email?: string;
  created_at: string;
  total?: number;
  currency_code?: string;
  summary?: any;
  customer?: any;
  items?: OrderItem[];
};

type OrdersResponse = {
  orders: Order[];
  count: number;
  offset: number;
  limit: number;
  summary?: any;
  customer?: any;
};

type VendorDetailResponse = {
  status: string;
  data: Vendor;
  message: string;
};

const VendorDetailsPage = () => {
  const { vendorId } = useParams();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState<SalesChannel | null>(
    null,
  );
  const [isChannelDrawerOpen, setIsChannelDrawerOpen] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [productPage, setProductPage] = useState(0);
  const [productLimit] = useState(5);
  const [selectedLocation, setSelectedLocation] =
    useState<StockLocation | null>(null);
  const [isLocationDrawerOpen, setIsLocationDrawerOpen] = useState(false);
  const [salesChannelSearch, setSalesChannelSearch] = useState("");
  const [salesChannelPage, setSalesChannelPage] = useState(0);
  const [salesChannelLimit] = useState(5);
  const [vendorSalesChannelSearch, setVendorSalesChannelSearch] = useState("");

  // Products table (page-level)
  const [productsTableChannelId, setProductsTableChannelId] =
    useState<string>("__all__");
  const [productsTableSearch, setProductsTableSearch] = useState("");
  const [productsTablePage, setProductsTablePage] = useState(0);
  const [productsTableLimit] = useState(10);

  // Orders table (page-level)
  const [ordersTableChannelId, setOrdersTableChannelId] =
    useState<string>("__all__");
  const [ordersTableSearch, setOrdersTableSearch] = useState("");
  const [ordersTablePage, setOrdersTablePage] = useState(0);
  const [ordersTableLimit] = useState(10);

  // Order detail drawer
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isOrderDrawerOpen, setIsOrderDrawerOpen] = useState(false);

  // Helper function to format address object
  const formatAddress = (address: any): string => {
    if (!address) return "-";
    if (typeof address === "string") return address;

    const parts = [
      address.address_1,
      address.address_2,
      address.company,
      address.city,
      address.province,
      address.country_code?.toUpperCase(),
      address.postal_code,
      address.phone,
    ].filter(Boolean);

    return parts.length > 0 ? parts.join(", ") : "-";
  };

  const { data, isLoading, error } = useQuery<VendorDetailResponse>({
    queryKey: ["vendor", vendorId],
    queryFn: () =>
      sdk.client.fetch(`/admin/custom/vendors/${vendorId}`, {
        method: "GET",
        headers: {
          "x-api-vendor": vendorId || "",
        },
      }),
    enabled: !!vendorId,
  });

  // Fetch products for selected sales channel
  const { data: productsData, isLoading: isLoadingProducts } =
    useQuery<ProductsResponse>({
      queryKey: [
        "channel-products",
        selectedChannel?.id,
        productPage,
        productSearch,
      ],
      queryFn: async () => {
        if (!selectedChannel?.id)
          return { products: [], count: 0, offset: 0, limit: productLimit };

        const offset = productPage * productLimit;
        const searchParam = productSearch
          ? `&q=${encodeURIComponent(productSearch)}`
          : "";

        const response = await sdk.client.fetch(
          `/admin/products?limit=${productLimit}&offset=${offset}&sales_channel_id[0]=${selectedChannel.id}${searchParam}&fields=id,title,handle,status,*collection,*sales_channels,variants.id,thumbnail,-type,-options,-tags,-images,-variants`,
          {
            method: "GET",
          },
        );
        return response as ProductsResponse;
      },
      enabled: !!selectedChannel?.id && isChannelDrawerOpen,
    });

  const handleChannelClick = (channel: SalesChannel) => {
    setSelectedChannel(channel);
    setProductSearch("");
    setProductPage(0);
    setIsChannelDrawerOpen(true);
  };

  const totalPages = productsData
    ? Math.ceil(productsData.count / productLimit)
    : 0;

  // Fetch stock location detail with sales channels
  const { data: locationData, isLoading: isLoadingLocation } =
    useQuery<StockLocationDetailResponse>({
      queryKey: ["stock-location-detail", selectedLocation?.id],
      queryFn: async () => {
        if (!selectedLocation?.id) {
          return { stock_location: { id: "", name: "", sales_channels: [] } };
        }

        const response = await sdk.client.fetch(
          `/admin/stock-locations/${selectedLocation.id}?fields=name,*sales_channels,*address`,
          {
            method: "GET",
          },
        );
        return response as StockLocationDetailResponse;
      },
      enabled: !!selectedLocation?.id && isLocationDrawerOpen,
    });

  const handleLocationClick = (location: StockLocation) => {
    setSelectedLocation(location);
    setSalesChannelSearch("");
    setSalesChannelPage(0);
    setIsLocationDrawerOpen(true);
  };

  // Sales channel IDs to use for products/orders API (from vendor)
  const vendorChannelIds = data?.data?.sales_channels?.map((c) => c.id) ?? [];

  const ALL_CHANNELS_VALUE = "__all__";
  const productsTableChannelIds =
    productsTableChannelId && productsTableChannelId !== ALL_CHANNELS_VALUE
      ? [productsTableChannelId]
      : vendorChannelIds;

  const ordersTableChannelIds =
    ordersTableChannelId && ordersTableChannelId !== ALL_CHANNELS_VALUE
      ? [ordersTableChannelId]
      : vendorChannelIds;

  // Fetch products for page-level table
  const { data: productsTableData, isLoading: isLoadingProductsTable } =
    useQuery<ProductsResponse>({
      queryKey: [
        "vendor-products-table",
        vendorId,
        productsTableChannelIds,
        productsTablePage,
        productsTableLimit,
        productsTableSearch,
      ],
      queryFn: async () => {
        if (vendorChannelIds.length === 0)
          return {
            products: [],
            count: 0,
            offset: 0,
            limit: productsTableLimit,
          };
        const offset = productsTablePage * productsTableLimit;
        const res = await sdk.client.fetch<ProductsResponse>(
          "/admin/products",
          {
            query: {
              sales_channel_id: productsTableChannelIds,
              limit: productsTableLimit,
              offset,
              ...(productsTableSearch.trim()
                ? { q: productsTableSearch.trim() }
                : {}),
            },
          },
        );
        return res;
      },
      enabled: !!vendorId && vendorChannelIds.length > 0,
    });

  // Fetch orders for page-level table
  const { data: ordersTableData, isLoading: isLoadingOrdersTable } =
    useQuery<OrdersResponse>({
      queryKey: [
        "vendor-orders-table",
        vendorId,
        ordersTableChannelIds,
        ordersTablePage,
        ordersTableLimit,
        ordersTableSearch,
      ],
      queryFn: async () => {
        if (vendorChannelIds.length === 0)
          return { orders: [], count: 0, offset: 0, limit: ordersTableLimit };
        const offset = ordersTablePage * ordersTableLimit;
        const res = await sdk.client.fetch<OrdersResponse>("/admin/orders", {
          query: {
            fields:
              "id,display_id,email,status,total,currency_code,created_at,summary,customer",
            sales_channel_id: ordersTableChannelIds,
            limit: ordersTableLimit,
            offset,
            ...(ordersTableSearch.trim()
              ? { q: ordersTableSearch.trim() }
              : {}),
          },
        });
        return res;
      },
      enabled: !!vendorId && vendorChannelIds.length > 0,
    });

  const productsTableTotalPages = productsTableData
    ? Math.ceil(productsTableData.count / productsTableLimit)
    : 0;
  const ordersTableTotalPages = ordersTableData
    ? Math.ceil(ordersTableData.count / ordersTableLimit)
    : 0;

  // KPI: products count (response.count)
  const { data: productsCountData } = useQuery<{ count: number }>({
    queryKey: ["vendor-products-count", vendorId, vendorChannelIds],
    queryFn: async () => {
      if (vendorChannelIds.length === 0) return { count: 0 };
      const res = await sdk.client.fetch<ProductsResponse>("/admin/products", {
        query: {
          sales_channel_id: vendorChannelIds,
          limit: 1,
          offset: 0,
        },
      });
      return { count: res.count ?? 0 };
    },
    enabled: !!vendorId,
  });

  // KPI: orders count (response.count)
  const { data: ordersCountData } = useQuery<{ count: number }>({
    queryKey: ["vendor-orders-count", vendorId, vendorChannelIds],
    queryFn: async () => {
      if (vendorChannelIds.length === 0) return { count: 0 };
      const res = await sdk.client.fetch<OrdersResponse>("/admin/orders", {
        query: {
          sales_channel_id: vendorChannelIds,
          limit: 1,
          offset: 0,
        },
      });
      return { count: res.count ?? 0 };
    },
    enabled: !!vendorId,
  });

  // Fetch order detail for drawer
  const { data: orderDetailData, isLoading: isLoadingOrderDetail } = useQuery({
    queryKey: ["order-detail", selectedOrderId],
    queryFn: async () => {
      if (!selectedOrderId) return null;
      const res = await sdk.client.fetch<{ order?: Order } | Order>(
        `/admin/orders/${selectedOrderId}`,
      );
      return (res && "order" in res ? res.order : res) as Order | null;
    },
    enabled: !!selectedOrderId && isOrderDrawerOpen,
  });

  const handleOrderRowClick = (order: Order) => {
    setSelectedOrderId(order.id);
    setIsOrderDrawerOpen(true);
  };

  // Filter and paginate sales channels for location
  const filteredSalesChannels =
    locationData?.stock_location.sales_channels?.filter((channel) =>
      channel.name.toLowerCase().includes(salesChannelSearch.toLowerCase()),
    ) || [];

  const totalSalesChannelPages = Math.ceil(
    filteredSalesChannels.length / salesChannelLimit,
  );
  const paginatedSalesChannels = filteredSalesChannels.slice(
    salesChannelPage * salesChannelLimit,
    (salesChannelPage + 1) * salesChannelLimit,
  );

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Vendor card skeleton */}
          <Container className="divide-y p-0 h-full">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-3">
                <Skeleton className="h-12 w-12 rounded-lg" />
                <Skeleton className="h-7 w-32" />
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-24 rounded-full" />
              </div>
              <Skeleton className="h-8 w-8 rounded" />
            </div>
            <div className="px-6 py-4">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="space-y-2">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-5 w-full" />
                  </div>
                ))}
              </div>
            </div>
          </Container>
          {/* Stock locations card skeleton */}
          <Container className="divide-y p-0 h-full">
            <div className="px-6 py-4">
              <Skeleton className="h-6 w-24" />
            </div>
            <div className="px-6 py-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Skeleton className="h-20 w-full rounded-lg" />
                <Skeleton className="h-20 w-full rounded-lg" />
              </div>
            </div>
          </Container>
        </div>
        {/* Sales channels table skeleton */}
        <Container className="divide-y p-0">
          <div className="px-6 py-4 flex items-center justify-between">
            <Skeleton className="h-6 w-36" />
            <Skeleton className="h-8 w-[250px]" />
          </div>
          <div className="overflow-x-auto px-6 pb-4">
            <Skeleton className="h-12 w-full rounded-t-lg" />
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-none" />
            ))}
          </div>
        </Container>
        {/* Products table skeleton */}
        <Container className="divide-y p-0">
          <div className="px-6 py-4 flex flex-wrap items-center gap-4 justify-between">
            <Skeleton className="h-6 w-24" />
            <div className="flex gap-3">
              <Skeleton className="h-8 w-[200px]" />
              <Skeleton className="h-8 w-[180px]" />
            </div>
          </div>
          <div className="overflow-x-auto px-6 pb-4">
            <Skeleton className="h-12 w-full rounded-t-lg" />
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-none" />
            ))}
          </div>
        </Container>
        {/* Orders table skeleton */}
        <Container className="divide-y p-0">
          <div className="px-6 py-4 flex flex-wrap items-center gap-4 justify-between">
            <Skeleton className="h-6 w-24" />
            <div className="flex gap-3">
              <Skeleton className="h-8 w-[200px]" />
              <Skeleton className="h-8 w-[180px]" />
            </div>
          </div>
          <div className="overflow-x-auto px-6 pb-4">
            <Skeleton className="h-12 w-full rounded-t-lg" />
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-none" />
            ))}
          </div>
        </Container>
      </div>
    );
  }

  if (error || !data?.data) {
    return (
      <Container className="divide-y p-0">
        <div className="flex items-center justify-between px-6 py-4">
          <Heading level="h2">Vendor not found</Heading>
        </div>
      </Container>
    );
  }

  const vendor = data.data;

  const filteredVendorSalesChannels =
    vendor.sales_channels?.filter((channel) =>
      channel.name
        .toLowerCase()
        .includes(vendorSalesChannelSearch.toLowerCase()),
    ) || [];

  const kpiChannels = vendor.sales_channels?.length ?? 0;
  const kpiStockLocations = vendor.stock_locations?.length ?? 0;
  const kpiProducts = productsCountData?.count ?? 0;
  const kpiOrders = ordersCountData?.count ?? 0;

  return (
    <div className="flex flex-col gap-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Container className="p-0 overflow-hidden border border-ui-border-base bg-ui-bg-component shadow-elevation-card rounded-lg">
          <div className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ui-bg-component border border-ui-border-base shadow-sm">
              <BuildingStorefront className="size-6 text-ui-fg-interactive" />
            </div>
            <div className="min-w-0 flex-1">
              <Text className="text-xs font-medium text-ui-fg-subtle uppercase tracking-wide">
                Kênh bán hàng
              </Text>
              <Text className="text-2xl mt-0.5 font-semibold tabular-nums text-ui-fg-base">
                {kpiChannels}
              </Text>
            </div>
          </div>
        </Container>
        <Container className="p-0 overflow-hidden border border-ui-border-base bg-ui-bg-component shadow-elevation-card rounded-lg">
          <div className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ui-bg-component border border-ui-border-base shadow-sm">
              <BuildingTax className="size-6 text-ui-fg-interactive" />
            </div>
            <div className="min-w-0 flex-1">
              <Text className="text-xs font-medium text-ui-fg-subtle uppercase tracking-wide">
                Kho hàng
              </Text>
              <Text className="text-2xl mt-0.5 font-semibold tabular-nums text-ui-fg-base">
                {kpiStockLocations}
              </Text>
            </div>
          </div>
        </Container>
        <Container className="p-0 overflow-hidden border border-ui-border-base bg-ui-bg-component shadow-elevation-card rounded-lg">
          <div className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ui-bg-component border border-ui-border-base shadow-sm">
              <GridList className="size-6 text-ui-fg-interactive" />
            </div>
            <div className="min-w-0 flex-1">
              <Text className="text-xs font-medium text-ui-fg-subtle uppercase tracking-wide">
                Sản phẩm
              </Text>
              <Text className="text-2xl mt-0.5 font-semibold tabular-nums text-ui-fg-base">
                {kpiProducts}
              </Text>
            </div>
          </div>
        </Container>
        <Container className="p-0 overflow-hidden border border-ui-border-base bg-ui-bg-component shadow-elevation-card rounded-lg">
          <div className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ui-bg-component border border-ui-border-base shadow-sm">
              <ShoppingCart className="size-6 text-ui-fg-interactive" />
            </div>
            <div className="min-w-0 flex-1">
              <Text className="text-xs font-medium text-ui-fg-subtle uppercase tracking-wide">
                Đơn hàng
              </Text>
              <Text className="text-2xl mt-0.5 font-semibold tabular-nums text-ui-fg-base">
                {kpiOrders}
              </Text>
            </div>
          </div>
        </Container>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Vendor Information Card */}
        <Container className="divide-y p-0 h-full">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              {/* Logo or Icon Placeholder */}
              <div className="flex-shrink-0">
                {vendor.logo ? (
                  <img
                    src={vendor.logo}
                    alt={vendor.name}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-lg bg-ui-bg-subtle flex items-center justify-center">
                    <Photo className="text-ui-fg-muted" />
                  </div>
                )}
              </div>
              <Heading level="h2">{vendor.name}</Heading>
              <Badge size="small" color="grey">
                {vendor.handle}
              </Badge>
              {vendor.user?.id ? (
                <Badge size="small" color="green">
                  <SquareGreenSolid className="text-ui-fg-subtle" />
                  Đã liên kết tài khoản
                </Badge>
              ) : (
                <Badge size="small" color="grey">
                  Chưa liên kết
                </Badge>
              )}
            </div>
            <DropdownMenu>
              <DropdownMenu.Trigger asChild>
                <Button variant="transparent" size="small">
                  <EllipsisHorizontal />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content>
                <DropdownMenu.Item
                  className="flex items-center gap-2"
                  onClick={() => setIsEditDrawerOpen(true)}
                >
                  <PencilSquare className="text-ui-fg-subtle" />
                  Chỉnh sửa
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  className="flex items-center gap-2"
                  onClick={() => setIsDrawerOpen(true)}
                  disabled={!!vendor.user?.id}
                >
                  <User className="text-ui-fg-subtle" />
                  Liên kết tài khoản
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu>
          </div>

          <div className="px-6 py-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Basic Information */}
              <div className="space-y-4">
                <div>
                  <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                    Mã ID
                  </Text>
                  <Copy content={vendor.id}>{vendor.id}</Copy>
                </div>

                <div>
                  <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                    Handle
                  </Text>
                  <Text className="text-sm">{vendor.handle}</Text>
                </div>

                <div>
                  <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                    Email
                  </Text>
                  <Text className="text-sm">{vendor.email || "-"}</Text>
                </div>

                <div>
                  <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                    Phone
                  </Text>
                  <Text className="text-sm">{vendor.phone || "-"}</Text>
                </div>
              </div>

              {/* Additional Information */}
              <div className="space-y-4">
                <div>
                  <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                    Mã số thuế
                  </Text>
                  <Text className="text-sm">{vendor.tax_code || "-"}</Text>
                </div>

                <div>
                  <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                    Địa chỉ
                  </Text>
                  <Text className="text-sm">{vendor.address || "-"}</Text>
                </div>

                <div>
                  <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                    Ngày tạo
                  </Text>
                  <Text className="text-sm">
                    {new Date(vendor.created_at).toLocaleString()}
                  </Text>
                </div>

                <div>
                  <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                    Ngày cập nhật
                  </Text>
                  <Text className="text-sm">
                    {new Date(vendor.updated_at).toLocaleString()}
                  </Text>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Stock Locations Card */}
        <Container className="divide-y p-0 h-full">
          <div className="px-6 py-4">
            <Heading level="h3" className="flex items-center gap-2">
              <BuildingTax className="text-ui-fg-subtle" />
              Kho hàng
            </Heading>
          </div>
          <div className="px-6 py-4">
            {vendor.stock_locations && vendor.stock_locations.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {vendor.stock_locations.map((location) => (
                  <div
                    key={location.id}
                    className="border rounded-lg p-4 hover:bg-ui-bg-subtle-hover cursor-pointer transition-colors"
                    onClick={() => handleLocationClick(location)}
                  >
                    <div className="flex items-center gap-2">
                      <Text className="font-medium">{location.name}</Text>
                      <Expand className="text-ui-fg-subtle" />
                    </div>
                    <Text className="text-xs text-ui-fg-muted mt-1">
                      ID: {location.id}
                    </Text>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState className="min-h-[200px]" />
            )}
          </div>
        </Container>
      </div>

      {/* Sales Channels Card */}
      <Container className="divide-y p-0">
        <div className="px-6 py-4 flex items-center justify-between">
          <Heading level="h2" className="flex items-center gap-2">
            <BuildingStorefront className="text-ui-fg-subtle" />
            Kênh bán hàng
          </Heading>
          {vendor.sales_channels && vendor.sales_channels.length > 0 && (
            <div className="w-full max-w-[250px]">
              <Input
                type="search"
                size="small"
                placeholder="Tìm kiếm kênh..."
                value={vendorSalesChannelSearch}
                onChange={(e) => setVendorSalesChannelSearch(e.target.value)}
              />
            </div>
          )}
        </div>
        <div className="overflow-x-auto">
          {!vendor.sales_channels || vendor.sales_channels.length === 0 ? (
            <EmptyState className="px-6" />
          ) : (
            <table className="w-full">
              <thead className="border-b border-ui-border-base bg-ui-bg-subtle-hover">
                <tr className="text-ui-fg-subtle">
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Kênh
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Mô tả
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Trạng thái
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ui-border-base">
                {filteredVendorSalesChannels.length === 0 ? (
                  <tr>
                    <td colSpan={3}>
                      <EmptyState className="py-8" />
                    </td>
                  </tr>
                ) : (
                  filteredVendorSalesChannels.map((channel) => (
                    <tr
                      key={channel.id}
                      className="hover:bg-ui-bg-subtle-hover cursor-pointer"
                      onClick={() => handleChannelClick(channel)}
                    >
                      <td className="px-6 py-4">
                        <Text className="font-medium">{channel.name}</Text>
                        <Text className="text-xs text-ui-fg-muted mt-1">
                          ID: {channel.id}
                        </Text>
                      </td>
                      <td className="px-6 py-4">
                        <Text className="text-sm text-ui-fg-subtle">
                          {channel.description || "-"}
                        </Text>
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          size="small"
                          color={channel.is_disabled ? "red" : "green"}
                        >
                          {channel.is_disabled ? "Disabled" : "Active"}
                        </Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </Container>

      {/* Products table - filter by vendor sales channels */}
      <Container className="divide-y p-0">
        <div className="px-6 py-4 flex flex-wrap items-center gap-4 justify-between">
          <Heading level="h2" className="flex items-center gap-2">
            <GridList className="text-ui-fg-subtle" />
            Sản phẩm
          </Heading>
          {vendor.sales_channels && vendor.sales_channels.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-ui-fg-subtle">
                  Kênh bán hàng
                </Label>
                <Select
                  value={productsTableChannelId}
                  onValueChange={(v) => {
                    setProductsTableChannelId(v);
                    setProductsTablePage(0);
                  }}
                >
                  <Select.Trigger className="w-[200px]">
                    <Select.Value placeholder="Tất cả kênh" />
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value={ALL_CHANNELS_VALUE}>
                      Tất cả kênh
                    </Select.Item>
                    {vendor.sales_channels.map((ch) => (
                      <Select.Item key={ch.id} value={ch.id}>
                        {ch.name}
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-ui-fg-subtle">Tìm kiếm</Label>
                <Input
                  type="search"
                  size="small"
                  placeholder="Tìm sản phẩm (q)..."
                  value={productsTableSearch}
                  onChange={(e) => {
                    setProductsTableSearch(e.target.value);
                    setProductsTablePage(0);
                  }}
                  className="w-[180px]"
                />
              </div>
            </div>
          )}
        </div>
        <div className="overflow-x-auto">
          {!vendor.sales_channels || vendor.sales_channels.length === 0 ? (
            <EmptyState className="px-6" />
          ) : isLoadingProductsTable ? (
            <div className="px-6 pb-4">
              <div className="flex border-b border-ui-border-base bg-ui-bg-subtle-hover px-6 py-3 gap-4">
                <Skeleton className="h-4 flex-1 min-w-[200px]" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
              </div>
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 px-6 py-4 border-b border-ui-border-base"
                >
                  <Skeleton className="h-10 w-10 rounded flex-shrink-0" />
                  <div className="flex-1 min-w-0 space-y-1">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              ))}
            </div>
          ) : productsTableData && productsTableData.products.length > 0 ? (
            <>
              <table className="w-full">
                <thead className="border-b border-ui-border-base bg-ui-bg-subtle-hover">
                  <tr className="text-ui-fg-subtle">
                    <th className="px-6 py-3 text-left text-sm font-medium">
                      Sản phẩm
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium">
                      Collection
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium">
                      Trạng thái
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ui-border-base">
                  {productsTableData.products.map((product) => (
                    <tr
                      key={product.id}
                      className="hover:bg-ui-bg-subtle-hover"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {product.thumbnail ? (
                            <img
                              src={product.thumbnail}
                              alt={product.title}
                              className="h-10 w-10 rounded object-cover"
                            />
                          ) : (
                            <div className="h-10 w-10 rounded bg-ui-bg-subtle flex items-center justify-center">
                              <Photo className="text-ui-fg-muted" />
                            </div>
                          )}
                          <div>
                            <Text className="font-medium">{product.title}</Text>
                            <Text className="text-xs text-ui-fg-muted">
                              {product.handle}
                            </Text>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Text className="text-sm text-ui-fg-subtle">
                          {product.collection?.title ?? "-"}
                        </Text>
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          size="small"
                          color={
                            product.status === "published" ? "green" : "grey"
                          }
                        >
                          {formatProductStatus(product.status)}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {productsTableTotalPages > 1 && (
                <div className="flex items-center justify-between px-6 py-3 border-t border-ui-border-base bg-ui-bg-subtle">
                  <Text className="text-sm text-ui-fg-subtle">
                    Trang {productsTablePage + 1} / {productsTableTotalPages} (
                    {productsTableData.count} sản phẩm)
                  </Text>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      size="small"
                      onClick={() =>
                        setProductsTablePage((p) => Math.max(0, p - 1))
                      }
                      disabled={productsTablePage === 0}
                    >
                      Trước
                    </Button>
                    <Button
                      variant="secondary"
                      size="small"
                      onClick={() =>
                        setProductsTablePage((p) =>
                          Math.min(productsTableTotalPages - 1, p + 1),
                        )
                      }
                      disabled={
                        productsTablePage >= productsTableTotalPages - 1
                      }
                    >
                      Sau
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <EmptyState className="px-6" />
          )}
        </div>
      </Container>

      {/* Orders table - filter by vendor sales channels */}
      <Container className="divide-y p-0">
        <div className="px-6 py-4 flex flex-wrap items-center gap-4 justify-between">
          <Heading level="h2" className="flex items-center gap-2">
            <ShoppingCart className="text-ui-fg-subtle" />
            Đơn hàng
          </Heading>
          {vendor.sales_channels && vendor.sales_channels.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-ui-fg-subtle">
                  Kênh bán hàng
                </Label>
                <Select
                  value={ordersTableChannelId}
                  onValueChange={(v) => {
                    setOrdersTableChannelId(v);
                    setOrdersTablePage(0);
                  }}
                >
                  <Select.Trigger className="w-[200px]">
                    <Select.Value placeholder="Tất cả kênh" />
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value={ALL_CHANNELS_VALUE}>
                      Tất cả kênh
                    </Select.Item>
                    {vendor.sales_channels.map((ch) => (
                      <Select.Item key={ch.id} value={ch.id}>
                        {ch.name}
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-ui-fg-subtle">Tìm kiếm</Label>
                <Input
                  type="search"
                  size="small"
                  placeholder="Tìm đơn hàng (q)..."
                  value={ordersTableSearch}
                  onChange={(e) => {
                    setOrdersTableSearch(e.target.value);
                    setOrdersTablePage(0);
                  }}
                  className="w-[180px]"
                />
              </div>
            </div>
          )}
        </div>
        <div className="overflow-x-auto">
          {!vendor.sales_channels || vendor.sales_channels.length === 0 ? (
            <EmptyState className="px-6" />
          ) : isLoadingOrdersTable ? (
            <div className="px-6 pb-4">
              <div className="flex border-b border-ui-border-base bg-ui-bg-subtle-hover px-6 py-3 gap-4">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-24" />
              </div>
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 px-6 py-4 border-b border-ui-border-base"
                >
                  <div className="space-y-1">
                    <Skeleton className="h-4 w-12" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-28" />
                </div>
              ))}
            </div>
          ) : ordersTableData && ordersTableData.orders.length > 0 ? (
            <>
              <table className="w-full">
                <thead className="border-b border-ui-border-base bg-ui-bg-subtle-hover">
                  <tr className="text-ui-fg-subtle">
                    <th className="px-6 py-3 text-left text-sm font-medium">
                      Mã đơn
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium">
                      Trạng thái
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium">
                      Tổng
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium">
                      Ngày tạo
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ui-border-base">
                  {ordersTableData.orders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-ui-bg-subtle-hover cursor-pointer"
                      onClick={() => handleOrderRowClick(order)}
                    >
                      <td className="px-6 py-4">
                        <Text className="font-medium">#{order.display_id}</Text>
                        <Text className="text-xs text-ui-fg-muted">
                          ID: {order.id}
                        </Text>
                      </td>
                      <td className="px-6 py-4">
                        <Text className="text-sm">{order.email ?? "-"}</Text>
                      </td>
                      <td className="px-6 py-4">
                        <Badge size="small" color="grey">
                          {formatOrderStatus(order.status)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Text className="text-sm">
                          {order.summary
                            ? formatCurrencyVND(
                                order.summary.current_order_total,
                              )
                            : "-"}
                        </Text>
                      </td>
                      <td className="px-6 py-4">
                        <Text className="text-sm text-ui-fg-subtle">
                          {new Date(order.created_at).toLocaleString()}
                        </Text>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {ordersTableTotalPages > 1 && (
                <div className="flex items-center justify-between px-6 py-3 border-t border-ui-border-base bg-ui-bg-subtle">
                  <Text className="text-sm text-ui-fg-subtle">
                    Trang {ordersTablePage + 1} / {ordersTableTotalPages} (
                    {ordersTableData.count} đơn hàng)
                  </Text>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      size="small"
                      onClick={() =>
                        setOrdersTablePage((p) => Math.max(0, p - 1))
                      }
                      disabled={ordersTablePage === 0}
                    >
                      Trước
                    </Button>
                    <Button
                      variant="secondary"
                      size="small"
                      onClick={() =>
                        setOrdersTablePage((p) =>
                          Math.min(ordersTableTotalPages - 1, p + 1),
                        )
                      }
                      disabled={ordersTablePage >= ordersTableTotalPages - 1}
                    >
                      Sau
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <EmptyState className="px-6" />
          )}
        </div>
      </Container>

      {/* Edit vendor drawer */}
      <CreateVendorDrawer
        open={isEditDrawerOpen}
        onOpenChange={setIsEditDrawerOpen}
        mode="edit"
        vendorData={
          vendor
            ? {
                id: vendor.id,
                name: vendor.name,
                phone: vendor.phone ?? null,
                tax_code: vendor.tax_code ?? null,
                logo: vendor.logo ?? null,
              }
            : undefined
        }
      />

      {/* Link vendor account drawer */}
      <LinkVendorAccountDrawer
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        vendorId={vendorId ?? ""}
        vendorEmail={vendor?.email ?? ""}
      />

      {/* Order Detail Drawer */}
      <Drawer
        open={isOrderDrawerOpen}
        onOpenChange={(open) => {
          setIsOrderDrawerOpen(open);
          if (!open) setSelectedOrderId(null);
        }}
      >
        <Drawer.Content>
          <Drawer.Header>
            <Heading>
              {orderDetailData
                ? `Đơn hàng #${orderDetailData.display_id}`
                : "Chi tiết đơn hàng"}
            </Heading>
            {orderDetailData && (
              <Text className="text-sm text-ui-fg-muted font-mono mt-1">
                ID: #{orderDetailData.display_id}
              </Text>
            )}
          </Drawer.Header>
          <Drawer.Body className="overflow-y-auto">
            {isLoadingOrderDetail ? (
              <div className="flex flex-col gap-6 p-6">
                <div className="space-y-4">
                  <Skeleton className="h-5 w-32" />
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-5 w-full" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : orderDetailData ? (
              <div className="flex flex-col gap-6 p-6">
                <div className="space-y-4">
                  <Heading level="h3">Thông tin đơn hàng</Heading>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                        Trạng thái
                      </Text>
                      <Badge size="small" color="grey">
                        {formatOrderStatus(orderDetailData.status)}
                      </Badge>
                    </div>
                    <div>
                      <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                        Email
                      </Text>
                      <Text className="text-sm">
                        {orderDetailData.email ?? "-"}
                      </Text>
                    </div>
                    <div>
                      <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                        Tổng tiền
                      </Text>
                      <Text className="text-sm">
                        {orderDetailData.summary
                          ? formatCurrencyVND(
                              orderDetailData.summary.current_order_total,
                            )
                          : "-"}
                      </Text>
                    </div>
                    <div>
                      <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                        Ngày tạo
                      </Text>
                      <Text className="text-sm">
                        {new Date(orderDetailData.created_at).toLocaleString()}
                      </Text>
                    </div>
                  </div>
                </div>

                {/* Order items table */}
                <div className="space-y-4">
                  <Heading level="h3">Sản phẩm</Heading>
                  {orderDetailData.items && orderDetailData.items.length > 0 ? (
                    <div className="overflow-x-auto border rounded-lg">
                      <table className="w-full">
                        <thead className="border-b border-ui-border-base bg-ui-bg-subtle-hover">
                          <tr className="text-ui-fg-subtle">
                            <th className="px-4 py-2 text-left text-xs font-medium">
                              Thông tin sản phẩm
                            </th>
                            <th className="px-4 py-2 text-right text-xs font-medium">
                              Giá
                            </th>
                            <th className="px-4 py-2 text-center text-xs font-medium">
                              SL
                            </th>
                            <th className="px-4 py-2 text-right text-xs font-medium">
                              Tổng
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-ui-border-base">
                          {orderDetailData.items.map((item) => {
                            const unitPrice = item.unit_price ?? 0;
                            const total = unitPrice * item.quantity;
                            return (
                              <tr
                                key={item.id}
                                className="hover:bg-ui-bg-subtle-hover"
                              >
                                <td className="px-4 py-2">
                                  <div className="flex items-center gap-2">
                                    {item.thumbnail ? (
                                      <img
                                        src={item.thumbnail}
                                        alt={item.title ?? ""}
                                        className="h-8 w-8 rounded object-cover flex-shrink-0"
                                      />
                                    ) : (
                                      <div className="h-8 w-8 rounded bg-ui-bg-subtle flex items-center justify-center flex-shrink-0">
                                        <Photo className="text-ui-fg-muted size-4" />
                                      </div>
                                    )}
                                    <div>
                                      <Text className="text-xs font-medium">
                                        {item.title ?? "-"}
                                      </Text>
                                      {(item.variant_sku ||
                                        item.variant_title) && (
                                        <Text className="text-[11px] text-ui-fg-muted mt-0.5">
                                          {[
                                            item.variant_sku,
                                            item.variant_title,
                                          ]
                                            .filter(Boolean)
                                            .join(" · ")}
                                        </Text>
                                      )}
                                    </div>
                                  </div>
                                </td>
                                <td className="px-4 py-2 text-right">
                                  <Text className="text-xs">
                                    {formatCurrencyVND(unitPrice)}
                                  </Text>
                                </td>
                                <td className="px-4 py-2 text-center">
                                  <Text className="text-xs">
                                    {item.quantity}
                                  </Text>
                                </td>
                                <td className="px-4 py-2 text-right">
                                  <Text className="text-xs font-medium">
                                    {formatCurrencyVND(total)}
                                  </Text>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="border rounded-lg">
                      <EmptyState className="py-8" />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-6">
                <Text className="text-ui-fg-subtle">
                  Không tải được thông tin đơn hàng.
                </Text>
              </div>
            )}
          </Drawer.Body>
          <Drawer.Footer>
            <Button
              variant="secondary"
              onClick={() => setIsOrderDrawerOpen(false)}
            >
              Đóng
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>

      {/* Sales Channel Detail Drawer */}
      <Drawer open={isChannelDrawerOpen} onOpenChange={setIsChannelDrawerOpen}>
        <Drawer.Content>
          <Drawer.Header>
            <Heading>
              {selectedChannel?.name || "Sales Channel Details"}
            </Heading>
            {selectedChannel && (
              <Text className="text-sm text-ui-fg-muted font-mono mt-1">
                ID: {selectedChannel.id}
              </Text>
            )}
          </Drawer.Header>
          <Drawer.Body className="overflow-y-auto">
            {selectedChannel && (
              <div className="flex flex-col gap-6 p-6">
                {/* Channel Information */}
                <div className="space-y-4">
                  <Heading level="h3">Thông tin kênh</Heading>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                        Tên
                      </Text>
                      <Text className="text-sm">{selectedChannel.name}</Text>
                    </div>
                    <div>
                      <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                        Trạng thái
                      </Text>
                      <Badge
                        size="small"
                        color={selectedChannel.is_disabled ? "red" : "green"}
                      >
                        {selectedChannel.is_disabled ? "Disabled" : "Active"}
                      </Badge>
                    </div>
                    <div className="col-span-2">
                      <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                        Mô tả
                      </Text>
                      <Text className="text-sm">
                        {selectedChannel.description || "-"}
                      </Text>
                    </div>
                  </div>
                </div>

                {/* Products Table */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Heading level="h3">Sản phẩm</Heading>
                    {productsData && (
                      <Text className="text-sm text-ui-fg-subtle">
                        {productsData.count} sản phẩm
                      </Text>
                    )}
                  </div>

                  {/* Search Input */}
                  <Input
                    type="search"
                    placeholder="Tìm kiếm sản phẩm..."
                    value={productSearch}
                    onChange={(e) => {
                      setProductSearch(e.target.value);
                      setProductPage(0); // Reset to first page on search
                    }}
                    className="w-full"
                  />

                  {isLoadingProducts ? (
                    <div className="space-y-4">
                      <Skeleton className="h-9 w-full rounded-md" />
                      <div className="border rounded-lg overflow-hidden">
                        <div className="flex border-b border-ui-border-base bg-ui-bg-subtle-hover px-4 py-3 gap-4">
                          <Skeleton className="h-4 flex-1" />
                          <Skeleton className="h-4 w-20" />
                          <Skeleton className="h-4 w-16" />
                        </div>
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div
                            key={i}
                            className="flex items-center gap-4 px-4 py-3 border-b border-ui-border-base"
                          >
                            <Skeleton className="h-10 w-10 rounded flex-shrink-0" />
                            <div className="flex-1 space-y-1">
                              <Skeleton className="h-4 w-2/3" />
                              <Skeleton className="h-3 w-1/3" />
                            </div>
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-5 w-14 rounded-full" />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : productsData && productsData.products.length > 0 ? (
                    <div className="overflow-x-auto border rounded-lg">
                      <table className="w-full">
                        <thead className="border-b border-ui-border-base bg-ui-bg-subtle-hover">
                          <tr className="text-ui-fg-subtle">
                            <th className="px-4 py-3 text-left text-sm font-medium">
                              Sản phẩm
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium">
                              Collection
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium">
                              Trạng thái
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-ui-border-base">
                          {productsData.products.map((product) => (
                            <tr
                              key={product.id}
                              className="hover:bg-ui-bg-subtle-hover"
                            >
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                  {product.thumbnail ? (
                                    <img
                                      src={product.thumbnail}
                                      alt={product.title}
                                      className="h-10 w-10 rounded object-cover"
                                    />
                                  ) : (
                                    <div className="h-10 w-10 rounded bg-ui-bg-subtle flex items-center justify-center">
                                      <Photo className="text-ui-fg-muted" />
                                    </div>
                                  )}
                                  <div>
                                    <Text className="font-medium">
                                      {product.title}
                                    </Text>
                                    <Text className="text-xs text-ui-fg-muted">
                                      {product.handle}
                                    </Text>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <Text className="text-sm text-ui-fg-subtle">
                                  {product.collection?.title || "-"}
                                </Text>
                              </td>
                              <td className="px-4 py-3">
                                <Badge
                                  size="small"
                                  color={
                                    product.status === "published"
                                      ? "green"
                                      : "grey"
                                  }
                                >
                                  {formatProductStatus(product.status)}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      {/* Pagination Controls */}
                      {totalPages > 1 && (
                        <div className="flex items-center justify-between px-4 py-3 border-t border-ui-border-base bg-ui-bg-subtle">
                          <Text className="text-sm text-ui-fg-subtle">
                            Trang {productPage + 1} / {totalPages}
                          </Text>
                          <div className="flex gap-2">
                            <Button
                              variant="secondary"
                              size="small"
                              onClick={() =>
                                setProductPage((prev) => Math.max(0, prev - 1))
                              }
                              disabled={productPage === 0}
                            >
                              Trước
                            </Button>
                            <Button
                              variant="secondary"
                              size="small"
                              onClick={() =>
                                setProductPage((prev) =>
                                  Math.min(totalPages - 1, prev + 1),
                                )
                              }
                              disabled={productPage >= totalPages - 1}
                            >
                              Sau
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="border rounded-lg">
                      <EmptyState className="py-8" />
                    </div>
                  )}
                </div>
              </div>
            )}
          </Drawer.Body>
          <Drawer.Footer>
            <Button
              variant="secondary"
              onClick={() => setIsChannelDrawerOpen(false)}
            >
              Đóng
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>

      {/* Stock Location Detail Drawer */}
      <Drawer
        open={isLocationDrawerOpen}
        onOpenChange={setIsLocationDrawerOpen}
      >
        <Drawer.Content>
          <Drawer.Header>
            <Heading>
              {selectedLocation?.name || "Stock Location Details"}
            </Heading>
            {selectedLocation && (
              <Text className="text-sm text-ui-fg-muted font-mono mt-1">
                ID: {selectedLocation.id}
              </Text>
            )}
          </Drawer.Header>
          <Drawer.Body className="overflow-y-auto">
            {selectedLocation && locationData && (
              <div className="flex flex-col gap-6 p-6">
                {/* Location Information */}
                <div className="space-y-4">
                  <Heading level="h3">Thông tin kho</Heading>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                        Tên
                      </Text>
                      <Text className="text-sm">
                        {locationData.stock_location.name}
                      </Text>
                    </div>
                    {locationData.stock_location.address &&
                    typeof locationData.stock_location.address === "object" ? (
                      <>
                        {locationData.stock_location.address.address_1 && (
                          <div className="col-span-2">
                            <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                              Địa chỉ 1
                            </Text>
                            <Text className="text-sm">
                              {locationData.stock_location.address.address_1}
                            </Text>
                          </div>
                        )}
                        {locationData.stock_location.address.address_2 && (
                          <div className="col-span-2">
                            <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                              Địa chỉ 2
                            </Text>
                            <Text className="text-sm">
                              {locationData.stock_location.address.address_2}
                            </Text>
                          </div>
                        )}
                        {locationData.stock_location.address.company && (
                          <div>
                            <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                              Công ty
                            </Text>
                            <Text className="text-sm">
                              {locationData.stock_location.address.company}
                            </Text>
                          </div>
                        )}
                        {locationData.stock_location.address.phone && (
                          <div>
                            <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                              Điện thoại
                            </Text>
                            <Text className="text-sm">
                              {locationData.stock_location.address.phone}
                            </Text>
                          </div>
                        )}
                        {locationData.stock_location.address.city && (
                          <div>
                            <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                              Thành phố
                            </Text>
                            <Text className="text-sm">
                              {locationData.stock_location.address.city}
                            </Text>
                          </div>
                        )}
                        {locationData.stock_location.address.province && (
                          <div>
                            <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                              Tỉnh/Thành
                            </Text>
                            <Text className="text-sm">
                              {locationData.stock_location.address.province}
                            </Text>
                          </div>
                        )}
                        {locationData.stock_location.address.country_code && (
                          <div>
                            <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                              Quốc gia
                            </Text>
                            <Text className="text-sm">
                              {locationData.stock_location.address.country_code.toUpperCase()}
                            </Text>
                          </div>
                        )}
                        {locationData.stock_location.address.postal_code && (
                          <div>
                            <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                              Mã bưu điện
                            </Text>
                            <Text className="text-sm">
                              {locationData.stock_location.address.postal_code}
                            </Text>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="col-span-2">
                        <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                          Địa chỉ
                        </Text>
                        <Text className="text-sm">
                          {typeof locationData.stock_location.address ===
                          "string"
                            ? locationData.stock_location.address
                            : "-"}
                        </Text>
                      </div>
                    )}
                  </div>
                </div>

                {/* Sales Channels Table */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Heading level="h3">Kênh bán hàng</Heading>
                    {filteredSalesChannels && (
                      <Text className="text-sm text-ui-fg-subtle">
                        {filteredSalesChannels.length} kênh
                      </Text>
                    )}
                  </div>

                  {/* Search Input */}
                  <Input
                    type="search"
                    placeholder="Tìm kiếm kênh..."
                    value={salesChannelSearch}
                    onChange={(e) => {
                      setSalesChannelSearch(e.target.value);
                      setSalesChannelPage(0); // Reset to first page on search
                    }}
                    className="w-full"
                  />

                  {isLoadingLocation ? (
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <Skeleton className="h-5 w-24" />
                        <div className="grid grid-cols-2 gap-4">
                          <Skeleton className="h-10 w-full" />
                          <Skeleton className="h-10 w-full" />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-9 w-full rounded-md" />
                        <div className="border rounded-lg overflow-hidden">
                          <div className="flex border-b border-ui-border-base bg-ui-bg-subtle-hover px-4 py-3 gap-4">
                            <Skeleton className="h-4 flex-1" />
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-4 w-20" />
                          </div>
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div
                              key={i}
                              className="flex items-center gap-4 px-4 py-3 border-b border-ui-border-base"
                            >
                              <Skeleton className="h-4 w-28" />
                              <Skeleton className="h-4 flex-1" />
                              <Skeleton className="h-5 w-14 rounded-full" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : paginatedSalesChannels &&
                    paginatedSalesChannels.length > 0 ? (
                    <div className="overflow-x-auto border rounded-lg">
                      <table className="w-full">
                        <thead className="border-b border-ui-border-base bg-ui-bg-subtle-hover">
                          <tr className="text-ui-fg-subtle">
                            <th className="px-4 py-3 text-left text-sm font-medium">
                              Tên
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium">
                              Mô tả
                            </th>
                            <th className="px-4 py-3 text-left text-sm font-medium">
                              Trạng thái
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-ui-border-base">
                          {paginatedSalesChannels.map((channel) => (
                            <tr
                              key={channel.id}
                              className="hover:bg-ui-bg-subtle-hover"
                            >
                              <td className="px-4 py-3">
                                <Text className="font-medium">
                                  {channel.name}
                                </Text>
                                <Text className="text-xs text-ui-fg-muted mt-1">
                                  ID: {channel.id}
                                </Text>
                              </td>
                              <td className="px-4 py-3">
                                <Text className="text-sm text-ui-fg-subtle">
                                  {channel.description || "-"}
                                </Text>
                              </td>
                              <td className="px-4 py-3">
                                <Badge
                                  size="small"
                                  color={channel.is_disabled ? "red" : "green"}
                                >
                                  {channel.is_disabled ? "Disabled" : "Active"}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      {/* Pagination Controls */}
                      {totalSalesChannelPages > 1 && (
                        <div className="flex items-center justify-between px-4 py-3 border-t border-ui-border-base bg-ui-bg-subtle">
                          <Text className="text-sm text-ui-fg-subtle">
                            Trang {salesChannelPage + 1} /{" "}
                            {totalSalesChannelPages}
                          </Text>
                          <div className="flex gap-2">
                            <Button
                              variant="secondary"
                              size="small"
                              onClick={() =>
                                setSalesChannelPage((prev) =>
                                  Math.max(0, prev - 1),
                                )
                              }
                              disabled={salesChannelPage === 0}
                            >
                              Trước
                            </Button>
                            <Button
                              variant="secondary"
                              size="small"
                              onClick={() =>
                                setSalesChannelPage((prev) =>
                                  Math.min(
                                    totalSalesChannelPages - 1,
                                    prev + 1,
                                  ),
                                )
                              }
                              disabled={
                                salesChannelPage >= totalSalesChannelPages - 1
                              }
                            >
                              Sau
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="border rounded-lg">
                      <EmptyState className="py-8" />
                    </div>
                  )}
                </div>
              </div>
            )}
          </Drawer.Body>
          <Drawer.Footer>
            <Button
              variant="secondary"
              onClick={() => setIsLocationDrawerOpen(false)}
            >
              Đóng
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </div>
  );
};

export const config = defineRouteConfig({
  label: "Vendor Details",
});

export default VendorDetailsPage;
