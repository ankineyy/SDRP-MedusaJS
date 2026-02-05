// src/admin/components/create-vendor-drawer.tsx
import { Button, Drawer, Heading, Input, Label, Textarea } from "@medusajs/ui"
import { useState } from "react"
import { sdk } from "../lib/sdk"
import { useQueryClient } from "@tanstack/react-query"

type CreateVendorDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const CreateVendorDrawer = ({ open, onOpenChange }: CreateVendorDrawerProps) => {
  const queryClient = useQueryClient()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    handle: "",
    email: "",
    logo: "",
    phone: "",
    address: "",
    tax_code: "",
    metadata: "{}",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setIsLoading(true)

    try {
      // Validate required fields
      const newErrors: Record<string, string> = {}
      if (!formData.name.trim()) {
        newErrors.name = "Name is required"
      }
      if (!formData.email.trim()) {
        newErrors.email = "Email is required"
      }

      // Validate JSON metadata
      let parsedMetadata = {}
      if (formData.metadata.trim()) {
        try {
          parsedMetadata = JSON.parse(formData.metadata)
        } catch {
          newErrors.metadata = "Invalid JSON format"
        }
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors)
        setIsLoading(false)
        return
      }

      // Create vendor
      const response = await sdk.client.fetch("/admin/custom/vendors", {
        method: "POST",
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
      }) as { status: string; data?: any; message?: string }

      if (response.status === "success") {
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
        })
        // Invalidate vendors query to refetch
        queryClient.invalidateQueries({ queryKey: ["vendors"] })
        onOpenChange(false)
      } else {
        setErrors({ general: response.message || "Failed to create vendor" })
      }
    } catch (error) {
      setErrors({ general: error instanceof Error ? error.message : "Failed to create vendor" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <Drawer.Content>
        <Drawer.Header>
          <Heading>Create Vendor</Heading>
        </Drawer.Header>
        <Drawer.Body className="p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {errors.general && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {errors.general}
              </div>
            )}

            <div>
              <Label htmlFor="name" className="mb-2">
                Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter vendor name"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <Label htmlFor="handle" className="mb-2">
                Handle
              </Label>
              <Input
                id="handle"
                value={formData.handle}
                onChange={(e) => setFormData({ ...formData, handle: e.target.value })}
                placeholder="Auto-generated if empty"
              />
              <p className="text-sm text-ui-fg-subtle mt-1">
                Leave empty to auto-generate from name
              </p>
            </div>

            <div>
              <Label htmlFor="email" className="mb-2">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="vendor@example.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <Label htmlFor="logo" className="mb-2">
                Logo URL
              </Label>
              <Input
                id="logo"
                value={formData.logo}
                onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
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
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1234567890"
              />
            </div>

            <div>
              <Label htmlFor="address" className="mb-2">
                Address
              </Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter vendor address"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="tax_code" className="mb-2">
                Tax Code
              </Label>
              <Input
                id="tax_code"
                value={formData.tax_code}
                onChange={(e) => setFormData({ ...formData, tax_code: e.target.value })}
                placeholder="Enter tax code"
              />
            </div>

            <div>
              <Label htmlFor="metadata" className="mb-2">
                Metadata (JSON)
              </Label>
              <Textarea
                id="metadata"
                value={formData.metadata}
                onChange={(e) => setFormData({ ...formData, metadata: e.target.value })}
                placeholder='{"key": "value"}'
                rows={4}
                className="font-mono text-sm"
              />
              {errors.metadata && <p className="text-red-500 text-sm mt-1">{errors.metadata}</p>}
            </div>

            <div className="flex gap-2 justify-end mt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type="submit" isLoading={isLoading}>
                Create Vendor
              </Button>
            </div>
          </form>
        </Drawer.Body>
      </Drawer.Content>
    </Drawer>
  )
}
