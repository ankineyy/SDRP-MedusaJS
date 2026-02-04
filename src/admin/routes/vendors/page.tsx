// src/admin/routes/vendors/page.tsx
import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Container, Heading, Input } from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { useMemo, useState, useEffect } from "react"
import { DataTable, useDataTable } from "@medusajs/ui"
import type { DataTablePaginationState } from "@medusajs/ui"
import { sdk } from "../../lib/sdk"
import { createColumnHelper } from "@tanstack/react-table"
import { useNavigate } from "react-router-dom"

type Vendor = {
  id: string
  handle: string
  name: string
  logo: string | null
  address: string
  email: string
  phone: string | null
  tax_code: string | null
}

type VendorsResponse = {
  status: string
  data: Vendor[]
  count: number
  limit: number
  offset: number
  message: string
}

const columnHelper = createColumnHelper<Vendor>()

const VendorsList = () => {
  const navigate = useNavigate()

  const columns = [
    columnHelper.accessor("name", {
      header: "Name",
      cell: (info) => (
        <button
          onClick={() => navigate(`/vendors/${info.row.original.id}`)}
          className="text-left hover:text-blue-600 cursor-pointer underline"
        >
          {info.getValue()}
        </button>
      ),
    }),
    columnHelper.accessor("handle", {
      header: "Handle",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("email", {
      header: "Email",
      cell: (info) => info.getValue() || "-",
    }),
    columnHelper.accessor("phone", {
      header: "Phone",
      cell: (info) => info.getValue() || "-",
    }),
    columnHelper.accessor("tax_code", {
      header: "Tax Code",
      cell: (info) => info.getValue() || "-",
    }),
  ]

  const limit = 15

  const [searchQuery, setSearchQuery] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  
  
  const [pagination, setPagination] = useState<DataTablePaginationState>({
    pageSize: limit,
    pageIndex: 0,
  })

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
      // Reset to first page when search changes
      setPagination((prev) => ({ ...prev, pageIndex: 0 }))
    }, 500)

    return () => clearTimeout(timer)
  }, [searchQuery])

  const offset = useMemo(() => {
    return pagination.pageIndex * limit
  }, [pagination])

  const { data, isLoading } = useQuery<VendorsResponse>({
    queryKey: ["vendors", offset, limit, debouncedSearch],
    queryFn: () =>
      sdk.client.fetch("/admin/custom/vendors", {
        method: "GET",
        query: {
          take: limit,
          skip: offset,
          ...(debouncedSearch && { name: debouncedSearch }),
        },
      }),
  })

  const vendors = data?.data || []

  const table = useDataTable({
    columns,
    data: vendors,
    rowCount: data?.count || 0,
    isLoading,
    pagination: {
      state: pagination,
      onPaginationChange: setPagination,
    },
    getRowId: (row) => row.id,
  })

  return (
    <Container className="divide-y p-0">
      <DataTable instance={table}>
        <DataTable.Toolbar className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center px-6 py-4">
          <Heading>Vendors</Heading>
          <div className="flex items-center gap-2">
            <Input
              type="search"
              placeholder="Search vendors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64"
            />
          </div>
        </DataTable.Toolbar>
        <DataTable.Table />
        <DataTable.Pagination />
      </DataTable>
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "Vendors",
})

export default VendorsList