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
} from "@medusajs/ui";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { sdk } from "../../../lib/sdk";
import { defineRouteConfig } from "@medusajs/admin-sdk";
import { EllipsisHorizontal, PencilSquare, Photo, User } from "@medusajs/icons";
import { useState } from "react";
import { LinkVendorAccountDrawer } from "../components/link-vendor-account-drawer";
import { CreateVendorDrawer } from "../components/create-vendor-drawer";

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
      <Container className="divide-y p-0">
        <div className="flex items-center justify-between px-6 py-4">
          <Heading level="h2">Loading...</Heading>
        </div>
      </Container>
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

  return (
    <div className="flex flex-col gap-4">
      {/* Vendor Information Card */}
      <Container className="divide-y p-0">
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

      {/* Sales Channels Card */}
      {vendor.sales_channels && vendor.sales_channels.length > 0 && (
        <Container className="divide-y p-0">
          <div className="px-6 py-4">
            <Heading level="h3">Kênh bán hàng</Heading>
          </div>
          <div className="overflow-x-auto">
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
                {vendor.sales_channels.map((channel) => (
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
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      )}

      {/* Stock Locations Card */}
      {vendor.stock_locations && vendor.stock_locations.length > 0 && (
        <Container className="divide-y p-0">
          <div className="px-6 py-4">
            <Heading level="h3">Kho hàng</Heading>
          </div>
          <div className="px-6 py-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {vendor.stock_locations.map((location) => (
                <div
                  key={location.id}
                  className="border rounded-lg p-4 hover:bg-ui-bg-subtle-hover cursor-pointer transition-colors"
                  onClick={() => handleLocationClick(location)}
                >
                  <Text className="font-medium">{location.name}</Text>
                  <Text className="text-xs text-ui-fg-muted mt-1">
                    ID: {location.id}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </Container>
      )}

      {/* Link Account Drawer */}
      <LinkVendorAccountDrawer
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        vendorId={vendorId || ""}
        vendorEmail={vendor.email}
      />

      {/* Edit Vendor Drawer */}
      <CreateVendorDrawer
        open={isEditDrawerOpen}
        onOpenChange={setIsEditDrawerOpen}
        mode="edit"
        vendorData={{
          id: vendor.id,
          name: vendor.name,
          phone: vendor.phone,
          tax_code: vendor.tax_code,
          logo: vendor.logo,
        }}
      />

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
                    <div className="py-8 text-center">
                      <Text className="text-ui-fg-subtle">Đang tải...</Text>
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
                                  {product.status}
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
                    <div className="py-8 text-center border rounded-lg">
                      <Text className="text-ui-fg-subtle">
                        Không có sản phẩm nào
                      </Text>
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
                    <div className="py-8 text-center">
                      <Text className="text-ui-fg-subtle">Đang tải...</Text>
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
                    <div className="py-8 text-center border rounded-lg">
                      <Text className="text-ui-fg-subtle">
                        Không có kênh bán hàng nào
                      </Text>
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
