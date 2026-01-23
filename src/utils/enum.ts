export enum methodNameEnum {
  APPOTA = "appota",
  STRIPE = "stripe",
  VIETQR = "vietqr",
}

export enum paymenTypeEnum {
  SHIPPING = "shipping",
  PICKUP = "pickup",
}
export enum StatusEnum {
  DRATF = "draft",
  PENDING = "pending",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
  FAILED = "failed",
  REFUNDED = "refunded",
  AUTHORIZED = "authorized",
  PARTIALLY_REFUNDED = "partially_refunded",
  PARTIALLY_CAPTURED = "partially_captured",
  CAPTURED = "captured",
  CREATED = "created",
  CONFIRMED = "confirmed",
  SHIPPED = "shipped",
  DELIVERED = "delivered",
  RETURNED = "returned",
  EXPIRED = "expired",
  CANCELED = "canceled",
  DECLINED = "declined",
  SUCCESS = "success",
  FAIL = "fail",
  ERROR = "error",
  LINK_ALIVE = "link_alive",
  REQUIREDS_ACTION = "requires_action",
}

export enum DeliveryStatusEnum {
  PROCESSING = "processing",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
  FAILED = "failed",
  REFUNDED = "refunded",
  AUTHORIZED = "authorized",
  PARTIALLY_REFUNDED = "partially_refunded",
  PARTIALLY_CAPTURED = "partially_captured",
  CAPTURED = "captured",
  CREATED = "created",
  CONFIRMED = "confirmed",
  SHIPPED = "shipped",
  DELIVERED = "delivered",
  RETURNED = "returned",
  EXPIRED = "expired",
  CANCELED = "canceled",
  DECLINED = "declined",
  ERROR = "error",
}
export enum TypeReceiptPaymentVoucher {
  RECEIPT = "receipt",
  PAYMENT = "payment",
}
export enum FromToReceiptPaymentVoucher {
  OTHER = "other",
  CUSTOMER = "customer",
  SUPPLIER = "supplier",
  STAFF = "staff",
  DELIVERY_PARTNER = "delivery_partner",
  BANK = "bank",
}
export enum DescriptionReceiptPaymentVoucher {
  OTHER = "other",
  TRANSFER_WITHDRAW = "transfer/withdraw",
  INTERNAL_TRANSFER = "internal_transfer",
}

export enum PaymentMethodReceiptPaymentVoucher {
  CARD = "card",
  TRANSFER = "transfer",
  E_WALLET = "e-wallet",
}

export enum MethodReceiptPaymentVoucher {
  CASH = "cash",
  BANK = "bank",
  E_WALLET = "e-wallet",
}
export enum StatusReceiptPaymentVoucher {
  DONE = "done",
  CANCELLED = "cancelled",
}
export enum PrintTemplateType {
  ORDER_PLACED = "order_placed",
  INVOICE_GENERATED = "invoice_generated",
  SHIPPING = "shipping",
  RETURNED = "returned",
  EXCHANGED = "exchanged",
  PURCHASE_ORDER = "purchase_order",
  RECEIVED = "received",
  RETURN_TO_SUPPLIER = "return_to_supplier",
  TRANSFERRED = "transferred",
  RECEIPT_VOUCHER = "RECEIPT_VOUCHER",
  PAYMENT_VOUCHER = "payment_voucher",
}
export enum StatusInvoice {
  COMPLETED = "completed",
  CANCELLED = "cancelled",
  PENDING = "pending",
}
export enum InvoiceType {
  SALE = "sale",
  REFUND = "refund",
}
export enum PurchaseOrderPaymentMethod {
  CASH = "cash",
  TRANSFER = "transfer",
  CARD = "card",
}
export enum PurchaseOrderStatus {
  PENDING = "pending",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}

export enum PurchaseOrderDiscountType {
  AMOUNT = "amount",
  PERCENT = "percent",
}

export enum ReceiptPaymentVoucherInvoiceType {
  PURCHASE_ORDER_RECEIPT = "purchase_order_receipt",
  PURCHASE_RETURN_RECEIPT = "purchase_return_receipt",
  STOCK_TAKING = "stock_taking",
  FINE_TICKET = "fine_ticket",
  SALES_INVOICE = "sales_invoice",
}

export enum DiscardStatus {
  CANCELLED = "cancelled",
  COMPLETED = "completed",
  PENDING = "pending",
}

export enum DiscardType {
  CANCELLATION_VOUCHER = "cancellation_voucher",
  DISPATCH_VOUCHER = "dispatch_voucher",
}

export enum InventoryMovementEnum {
  STOCKTAKE = "stocktake",
  PURCHASE_RECEIPT = "purchase_receipt",
  DISCARD = "discard",
  DISCARD_SUPLLIER = "discard_supplier",
  MANUAL = "manual",
  STOCK_STRANFER = "stock_transfer",
  PURCHASE_RETURN = "purchase_return",
  WARRANTY = "warranty",
  EXCHANGE = "exchange",
  SYNC = "sync",
}

export enum PurchaseReturnStatus {
  DRAFT = "draft",
  RETURNED = "returned",
  CANCELLED = "cancelled",
}

export enum DiscountType {
  AMOUNT = "amount",
  PERCENT = "percent",
}

export enum MaterialReceiptStatus {
  PENDING = "pending",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}
