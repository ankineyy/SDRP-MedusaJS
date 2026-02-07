// src/admin/components/link-vendor-account-drawer.tsx
import { Button, Drawer, Input, Label, Text, toast } from "@medusajs/ui";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sdk } from "../../../lib/sdk";

type LinkVendorAccountDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vendorId: string;
  vendorEmail: string;
};

export const LinkVendorAccountDrawer = ({
  open,
  onOpenChange,
  vendorId,
  vendorEmail,
}: LinkVendorAccountDrawerProps) => {
  const queryClient = useQueryClient();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const linkAccountMutation = useMutation({
    mutationFn: async (payload: { email: string; password: string }) => {
      return sdk.client.fetch(`/admin/custom/vendors/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-VENDOR": vendorId,
        },
        body: payload,
      });
    },
    onSuccess: () => {
      toast.success("Liên kết tài khoản thành công", {
        description: "Tài khoản đã được tạo và liên kết với vendor",
      });
      handleClose();
      queryClient.invalidateQueries({ queryKey: ["vendor", vendorId] });
    },
    onError: (error: any) => {
      toast.error("Liên kết tài khoản thất bại", {
        description: error?.message || "Đã có lỗi xảy ra",
      });
    },
  });

  const handleClose = () => {
    onOpenChange(false);
    setPassword("");
    setConfirmPassword("");
    setPasswordError("");
  };

  const handleSubmit = () => {
    // Validation
    if (password.length < 6) {
      setPasswordError("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }
    if (password !== confirmPassword) {
      setPasswordError("Mật khẩu xác nhận không khớp");
      return;
    }

    setPasswordError("");
    linkAccountMutation.mutate({
      email: vendorEmail,
      password,
    });
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Liên kết tài khoản</Drawer.Title>
          <Drawer.Description>
            Tạo tài khoản user mới cho vendor này
          </Drawer.Description>
        </Drawer.Header>
        <Drawer.Body className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={vendorEmail}
              disabled
              className="mt-2"
            />
            <Text className="text-xs text-ui-fg-subtle mt-1">
              Email được lấy từ thông tin vendor
            </Text>
          </div>

          <div>
            <Label htmlFor="password">Mật khẩu</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Nhập lại mật khẩu"
              className="mt-2"
            />
          </div>

          {passwordError && (
            <Text className="text-sm text-red-500">{passwordError}</Text>
          )}
        </Drawer.Body>
        <Drawer.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Hủy
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={linkAccountMutation.isPending}
          >
            {linkAccountMutation.isPending ? "Đang xử lý..." : "Tạo tài khoản"}
          </Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
};
