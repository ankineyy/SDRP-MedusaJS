// src/admin/components/create-vendor-drawer.tsx
import {
  Button,
  Drawer,
  Heading,
  Input,
  Label,
  Textarea,
  toast,
} from "@medusajs/ui";
import { useState, useEffect } from "react";
import { sdk } from "../../../lib/sdk";
import { useQueryClient } from "@tanstack/react-query";

type VendorData = {
  id: string;
  name: string;
  phone: string | null;
  tax_code: string | null;
  logo: string | null;
};

type CreateVendorDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode?: "create" | "edit";
  vendorData?: VendorData;
};

export const CreateVendorDrawer = ({
  open,
  onOpenChange,
  mode = "create",
  vendorData,
}: CreateVendorDrawerProps) => {
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: vendorData?.name || "",
    handle: "",
    email: "",
    logo: vendorData?.logo || "",
    phone: vendorData?.phone || "",
    address: "",
    tax_code: vendorData?.tax_code || "",
    metadata: "{}",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync form when opening in edit mode with vendorData
  useEffect(() => {
    if (open && mode === "edit" && vendorData) {
      setFormData({
        name: vendorData.name || "",
        handle: "",
        email: "",
        logo: vendorData.logo || "",
        phone: vendorData.phone || "",
        address: "",
        tax_code: vendorData.tax_code || "",
        metadata: "{}",
      });
      setErrors({});
    }
  }, [
    open,
    mode,
    vendorData?.id,
    vendorData?.name,
    vendorData?.phone,
    vendorData?.tax_code,
    vendorData?.logo,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);

    try {
      // Validate required fields
      const newErrors: Record<string, string> = {};
      if (!formData.name.trim()) {
        newErrors.name = "Name is required";
      }

      // Only validate email in create mode
      if (mode === "create" && !formData.email.trim()) {
        newErrors.email = "Email is required";
      }

      // Validate JSON metadata (only in create mode)
      let parsedMetadata = {};
      if (mode === "create" && formData.metadata.trim()) {
        try {
          parsedMetadata = JSON.parse(formData.metadata);
        } catch {
          newErrors.metadata = "Invalid JSON format";
        }
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setIsLoading(false);
        return;
      }

      let response;
      if (mode === "edit" && vendorData) {
        // Update vendor
        response = (await sdk.client.fetch(
          `/admin/custom/vendors/${vendorData.id}`,
          {
            method: "PUT",
            headers: {
              "x-api-vendor": vendorData.id,
            },
            body: {
              name: formData.name,
              phone: formData.phone || null,
              tax_code: formData.tax_code || null,
              logo: formData.logo || null,
            },
          },
        )) as { status: string; data?: any; message?: string };
      } else {
        // Create vendor
        response = (await sdk.client.fetch("/admin/custom/vendors", {
          method: "POST",
          headers: {
            "x-api-vendor": vendorData?.id || "",
          },
          body: {
            name: formData.name,
            handle: formData.handle || undefined,
            email: formData.email,
            logo: formData.logo || undefined,
            phone: formData.phone || undefined,
            address: formData.address || undefined,
            tax_code: formData.tax_code || undefined,
            metadata: parsedMetadata,
          },
        })) as { status: string; data?: any; message?: string };
      }

      if (response.status === "success") {
        // Show success toast
        toast.success(
          mode === "edit"
            ? "Vendor updated successfully"
            : "Vendor created successfully",
          {
            description:
              mode === "edit"
                ? `${formData.name} has been updated`
                : `${formData.name} has been created`,
          },
        );

        // Reset form
        setFormData({
          name: "",
          handle: "",
          email: "",
          logo: "",
          phone: "",
          address: "",
          tax_code: "",
          metadata: "{}",
        });
        // Invalidate queries to refetch
        queryClient.invalidateQueries({ queryKey: ["vendors"] });
        if (mode === "edit" && vendorData) {
          queryClient.invalidateQueries({
            queryKey: ["vendor", vendorData.id],
          });
        }
        onOpenChange(false);
      } else {
        toast.error(
          mode === "edit"
            ? "Failed to update vendor"
            : "Failed to create vendor",
          {
            description: response.message || "An error occurred",
          },
        );
      }
    } catch (error) {
      toast.error("Failed to create vendor", {
        description:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <Drawer.Content>
        <Drawer.Header>
          <Heading>
            {mode === "edit"
              ? "Chỉnh sửa nhà cung cấp"
              : "Tạo mới nhà cung cấp"}
          </Heading>
        </Drawer.Header>
        <Drawer.Body className="overflow-y-auto">
          <form
            id="create-vendor-form"
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 p-6"
          >
            <div>
              <Label htmlFor="name" className="mb-2">
                Tên <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter vendor name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {mode === "create" && (
              <div>
                <Label htmlFor="handle" className="mb-2">
                  Handle
                </Label>
                <Input
                  id="handle"
                  value={formData.handle}
                  onChange={(e) =>
                    setFormData({ ...formData, handle: e.target.value })
                  }
                  placeholder="Auto-generated if empty"
                />
                <p className="text-sm text-ui-fg-subtle mt-1">
                  Tự động tạo nếu để trống
                </p>
              </div>
            )}

            {mode === "create" && (
              <div>
                <Label htmlFor="email" className="mb-2">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="vendor@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>
            )}

            <div>
              <Label htmlFor="logo" className="mb-2">
                Logo URL
              </Label>
              <Input
                id="logo"
                value={formData.logo}
                onChange={(e) =>
                  setFormData({ ...formData, logo: e.target.value })
                }
                placeholder="https://example.com/logo.png"
              />
            </div>

            <div>
              <Label htmlFor="phone" className="mb-2">
                Phone
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+1234567890"
              />
            </div>

            <div>
              <Label htmlFor="tax_code" className="mb-2">
                Mã số thuế
              </Label>
              <Input
                id="tax_code"
                value={formData.tax_code}
                onChange={(e) =>
                  setFormData({ ...formData, tax_code: e.target.value })
                }
                placeholder="Enter tax code"
              />
            </div>

            {mode === "create" && (
              <>
                <div>
                  <Label htmlFor="address" className="mb-2">
                    Address
                  </Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    placeholder="Enter vendor address"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="metadata" className="mb-2">
                    Metadata (JSON)
                  </Label>
                  <Textarea
                    id="metadata"
                    value={formData.metadata}
                    onChange={(e) =>
                      setFormData({ ...formData, metadata: e.target.value })
                    }
                    placeholder='{"key": "value"}'
                    rows={4}
                    className="font-mono text-sm"
                  />
                  {errors.metadata && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.metadata}
                    </p>
                  )}
                </div>
              </>
            )}
          </form>
        </Drawer.Body>
        <Drawer.Footer>
          <Button
            type="button"
            variant="secondary"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Hủy
          </Button>
          <Button type="submit" form="create-vendor-form" isLoading={isLoading}>
            {mode === "edit" ? "Cập nhật" : "Tạo mới"}
          </Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
};
