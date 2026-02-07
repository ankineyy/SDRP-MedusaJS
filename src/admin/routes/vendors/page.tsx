// src/admin/routes/vendors/page.tsx
import { defineRouteConfig } from "@medusajs/admin-sdk";
import { Container, Heading, Input, Button } from "@medusajs/ui";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState, useEffect } from "react";
import { DataTable, useDataTable } from "@medusajs/ui";
import type { DataTablePaginationState } from "@medusajs/ui";
import { sdk } from "../../lib/sdk";
import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";
import { CreateVendorDrawer } from "./components/create-vendor-drawer";
import { Photo, UserGroup } from "@medusajs/icons";

type Vendor = {
  id: string;
  handle: string;
  name: string;
  logo: string | null;
  address: string;
  email: string;
  phone: string | null;
  tax_code: string | null;
};

type VendorsResponse = {
  status: string;
  data: Vendor[];
  count: number;
  limit: number;
  offset: number;
  message: string;
};

const columnHelper = createColumnHelper<Vendor>();

const VendorsList = () => {
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const columns = [
    columnHelper.accessor("logo", {
      header: "",
      cell: (info) => (
        <div
          onClick={() => navigate(`/vendors/${info.row.original.id}`)}
          className="cursor-pointer flex items-center"
        >
          {info.getValue() ? (
            <div className="h-8 w-8 rounded border border-ui-border-base bg-white shadow-sm overflow-hidden flex-shrink-0">
              <img
                src={info.getValue() || ""}
                alt={info.row.original.name}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="h-8 w-8 rounded border border-ui-border-base bg-ui-bg-subtle flex items-center justify-center flex-shrink-0">
              <Photo className="text-ui-fg-muted" />
            </div>
          )}
        </div>
      ),
      size: 40,
    }),
    columnHelper.accessor("name", {
      header: "Tên",
      cell: (info) => (
        <div
          onClick={() => navigate(`/vendors/${info.row.original.id}`)}
          className="cursor-pointer"
        >
          {info.getValue()}
        </div>
      ),
    }),
    columnHelper.accessor("handle", {
      header: "Handle",
      cell: (info) => (
        <div
          onClick={() => navigate(`/vendors/${info.row.original.id}`)}
          className="cursor-pointer"
        >
          {info.getValue()}
        </div>
      ),
    }),
    columnHelper.accessor("email", {
      header: "Email",
      cell: (info) => (
        <div
          onClick={() => navigate(`/vendors/${info.row.original.id}`)}
          className="cursor-pointer"
        >
          {info.getValue() || "-"}
        </div>
      ),
    }),
    columnHelper.accessor("phone", {
      header: "Số điện thoại",
      cell: (info) => (
        <div
          onClick={() => navigate(`/vendors/${info.row.original.id}`)}
          className="cursor-pointer"
        >
          {info.getValue() || "-"}
        </div>
      ),
    }),
    columnHelper.accessor("tax_code", {
      header: "Mã số thuế",
      cell: (info) => (
        <div
          onClick={() => navigate(`/vendors/${info.row.original.id}`)}
          className="cursor-pointer"
        >
          {info.getValue() || "-"}
        </div>
      ),
    }),
  ];

  const limit = 15;

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [pagination, setPagination] = useState<DataTablePaginationState>({
    pageSize: limit,
    pageIndex: 0,
  });

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      // Reset to first page when search changes
      setPagination((prev) => ({ ...prev, pageIndex: 0 }));
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const offset = useMemo(() => {
    return pagination.pageIndex * limit;
  }, [pagination]);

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
  });

  const vendors = data?.data || [];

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
  });

  return (
    <>
      <Container className="divide-y p-0">
        <DataTable instance={table}>
          <DataTable.Toolbar className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center px-6 py-4">
            <Heading>Quản lý nhà cung cấp</Heading>
            <div className="flex items-center gap-2">
              <Input
                type="search"
                placeholder="Tìm kiếm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64"
              />
              <Button variant="secondary" onClick={() => setIsDrawerOpen(true)}>
                Tạo
              </Button>
            </div>
          </DataTable.Toolbar>
          <DataTable.Table />
          <DataTable.Pagination />
        </DataTable>
      </Container>

      <CreateVendorDrawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen} />
    </>
  );
};

export const config = defineRouteConfig({
  label: "Quản lý nhà cung cấp",
  icon: UserGroup,
  rank: 2,
});

export default VendorsList;
