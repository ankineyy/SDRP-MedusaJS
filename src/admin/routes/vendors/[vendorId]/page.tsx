// src/admin/routes/vendors/[vendorId]/page.tsx
import { Container, Heading, Badge, Text, DropdownMenu, Button } from "@medusajs/ui"
import { useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../../../lib/sdk"
import { defineRouteConfig } from "@medusajs/admin-sdk"
import { EllipsisHorizontal, Photo } from "@medusajs/icons"
import { useState } from "react"
import { LinkVendorAccountDrawer } from "../../../components/link-vendor-account-drawer"
import { CreateVendorDrawer } from "../../../components/create-vendor-drawer"

type SalesChannel = {
  id: string
  name: string
  description: string | null
  is_disabled: boolean
}

type StockLocation = {
  id: string
  name: string
  address: any
}

type User = {
  id: string
  email: string
  first_name?: string
  last_name?: string
}

type Vendor = {
  id: string
  handle: string
  name: string
  logo: string | null
  address: string
  email: string
  phone: string | null
  tax_code: string | null
  metadata: Record<string, any>
  created_at: string
  updated_at: string
  deleted_at: string | null
  sales_channels?: SalesChannel[]
  stock_locations?: StockLocation[]
  user?: User
}

type VendorDetailResponse = {
  status: string
  data: Vendor
  message: string
}

const VendorDetailsPage = () => {
  const { vendorId } = useParams()
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false)

  const { data, isLoading, error } = useQuery<VendorDetailResponse>({
    queryKey: ["vendor", vendorId],
    queryFn: () =>
      sdk.client.fetch(`/admin/custom/vendors/${vendorId}`, {
        method: "GET",
      }),
    enabled: !!vendorId,
  })

  if (isLoading) {
    return (
      <Container className="divide-y p-0">
        <div className="flex items-center justify-between px-6 py-4">
          <Heading level="h2">Loading...</Heading>
        </div>
      </Container>
    )
  }

  if (error || !data?.data) {
    return (
      <Container className="divide-y p-0">
        <div className="flex items-center justify-between px-6 py-4">
          <Heading level="h2">Vendor not found</Heading>
        </div>
      </Container>
    )
  }

  const vendor = data.data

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
              <DropdownMenu.Item onClick={() => setIsEditDrawerOpen(true)}>
                Chỉnh sửa
              </DropdownMenu.Item>
              <DropdownMenu.Item 
                onClick={() => setIsDrawerOpen(true)}
                disabled={!!vendor.user?.id}
              >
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
                  Vendor ID
                </Text>
                <Text className="text-sm">{vendor.id}</Text>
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
                  Tax Code
                </Text>
                <Text className="text-sm">{vendor.tax_code || "-"}</Text>
              </div>

              <div>
                <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                  Address
                </Text>
                <Text className="text-sm">{vendor.address || "-"}</Text>
              </div>

              <div>
                <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                  Created At
                </Text>
                <Text className="text-sm">
                  {new Date(vendor.created_at).toLocaleString()}
                </Text>
              </div>

              <div>
                <Text className="text-ui-fg-subtle text-sm font-medium mb-1">
                  Updated At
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
            <Heading level="h3">Sales Channels</Heading>
          </div>
          <div className="px-6 py-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {vendor.sales_channels.map((channel) => (
                <div key={channel.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Text className="font-medium">{channel.name}</Text>
                    <Badge size="small" color={channel.is_disabled ? "red" : "green"}>
                      {channel.is_disabled ? "Disabled" : "Active"}
                    </Badge>
                  </div>
                  {channel.description && (
                    <Text className="text-sm text-ui-fg-subtle">
                      {channel.description}
                    </Text>
                  )}
                  <Text className="text-xs text-ui-fg-muted mt-2">
                    ID: {channel.id}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </Container>
      )}

      {/* Stock Locations Card */}
      {vendor.stock_locations && vendor.stock_locations.length > 0 && (
        <Container className="divide-y p-0">
          <div className="px-6 py-4">
            <Heading level="h3">Stock Locations</Heading>
          </div>
          <div className="px-6 py-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {vendor.stock_locations.map((location) => (
                <div key={location.id} className="border rounded-lg p-4">
                  <Text className="font-medium mb-2">{location.name}</Text>
                  {location.address && (
                    <Text className="text-sm text-ui-fg-subtle">
                      {typeof location.address === 'string' 
                        ? location.address 
                        : JSON.stringify(location.address)}
                    </Text>
                  )}
                  <Text className="text-xs text-ui-fg-muted mt-2">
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
    </div>
  )
}

export const config = defineRouteConfig({
  label: "Vendor Details",
})

export default VendorDetailsPage