"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialReceiptStatus = exports.DiscountType = exports.PurchaseReturnStatus = exports.InventoryMovementEnum = exports.DiscardType = exports.DiscardStatus = exports.ReceiptPaymentVoucherInvoiceType = exports.PurchaseOrderDiscountType = exports.PurchaseOrderStatus = exports.PurchaseOrderPaymentMethod = exports.InvoiceType = exports.StatusInvoice = exports.PrintTemplateType = exports.StatusReceiptPaymentVoucher = exports.MethodReceiptPaymentVoucher = exports.PaymentMethodReceiptPaymentVoucher = exports.DescriptionReceiptPaymentVoucher = exports.FromToReceiptPaymentVoucher = exports.TypeReceiptPaymentVoucher = exports.DeliveryStatusEnum = exports.StatusEnum = exports.paymenTypeEnum = exports.methodNameEnum = void 0;
var methodNameEnum;
(function (methodNameEnum) {
    methodNameEnum["APPOTA"] = "appota";
    methodNameEnum["STRIPE"] = "stripe";
    methodNameEnum["VIETQR"] = "vietqr";
})(methodNameEnum || (exports.methodNameEnum = methodNameEnum = {}));
var paymenTypeEnum;
(function (paymenTypeEnum) {
    paymenTypeEnum["SHIPPING"] = "shipping";
    paymenTypeEnum["PICKUP"] = "pickup";
})(paymenTypeEnum || (exports.paymenTypeEnum = paymenTypeEnum = {}));
var StatusEnum;
(function (StatusEnum) {
    StatusEnum["DRATF"] = "draft";
    StatusEnum["PENDING"] = "pending";
    StatusEnum["COMPLETED"] = "completed";
    StatusEnum["CANCELLED"] = "cancelled";
    StatusEnum["FAILED"] = "failed";
    StatusEnum["REFUNDED"] = "refunded";
    StatusEnum["AUTHORIZED"] = "authorized";
    StatusEnum["PARTIALLY_REFUNDED"] = "partially_refunded";
    StatusEnum["PARTIALLY_CAPTURED"] = "partially_captured";
    StatusEnum["CAPTURED"] = "captured";
    StatusEnum["CREATED"] = "created";
    StatusEnum["CONFIRMED"] = "confirmed";
    StatusEnum["SHIPPED"] = "shipped";
    StatusEnum["DELIVERED"] = "delivered";
    StatusEnum["RETURNED"] = "returned";
    StatusEnum["EXPIRED"] = "expired";
    StatusEnum["CANCELED"] = "canceled";
    StatusEnum["DECLINED"] = "declined";
    StatusEnum["SUCCESS"] = "success";
    StatusEnum["FAIL"] = "fail";
    StatusEnum["ERROR"] = "error";
    StatusEnum["LINK_ALIVE"] = "link_alive";
    StatusEnum["REQUIREDS_ACTION"] = "requires_action";
})(StatusEnum || (exports.StatusEnum = StatusEnum = {}));
var DeliveryStatusEnum;
(function (DeliveryStatusEnum) {
    DeliveryStatusEnum["PROCESSING"] = "processing";
    DeliveryStatusEnum["COMPLETED"] = "completed";
    DeliveryStatusEnum["CANCELLED"] = "cancelled";
    DeliveryStatusEnum["FAILED"] = "failed";
    DeliveryStatusEnum["REFUNDED"] = "refunded";
    DeliveryStatusEnum["AUTHORIZED"] = "authorized";
    DeliveryStatusEnum["PARTIALLY_REFUNDED"] = "partially_refunded";
    DeliveryStatusEnum["PARTIALLY_CAPTURED"] = "partially_captured";
    DeliveryStatusEnum["CAPTURED"] = "captured";
    DeliveryStatusEnum["CREATED"] = "created";
    DeliveryStatusEnum["CONFIRMED"] = "confirmed";
    DeliveryStatusEnum["SHIPPED"] = "shipped";
    DeliveryStatusEnum["DELIVERED"] = "delivered";
    DeliveryStatusEnum["RETURNED"] = "returned";
    DeliveryStatusEnum["EXPIRED"] = "expired";
    DeliveryStatusEnum["CANCELED"] = "canceled";
    DeliveryStatusEnum["DECLINED"] = "declined";
    DeliveryStatusEnum["ERROR"] = "error";
})(DeliveryStatusEnum || (exports.DeliveryStatusEnum = DeliveryStatusEnum = {}));
var TypeReceiptPaymentVoucher;
(function (TypeReceiptPaymentVoucher) {
    TypeReceiptPaymentVoucher["RECEIPT"] = "receipt";
    TypeReceiptPaymentVoucher["PAYMENT"] = "payment";
})(TypeReceiptPaymentVoucher || (exports.TypeReceiptPaymentVoucher = TypeReceiptPaymentVoucher = {}));
var FromToReceiptPaymentVoucher;
(function (FromToReceiptPaymentVoucher) {
    FromToReceiptPaymentVoucher["OTHER"] = "other";
    FromToReceiptPaymentVoucher["CUSTOMER"] = "customer";
    FromToReceiptPaymentVoucher["SUPPLIER"] = "supplier";
    FromToReceiptPaymentVoucher["STAFF"] = "staff";
    FromToReceiptPaymentVoucher["DELIVERY_PARTNER"] = "delivery_partner";
    FromToReceiptPaymentVoucher["BANK"] = "bank";
})(FromToReceiptPaymentVoucher || (exports.FromToReceiptPaymentVoucher = FromToReceiptPaymentVoucher = {}));
var DescriptionReceiptPaymentVoucher;
(function (DescriptionReceiptPaymentVoucher) {
    DescriptionReceiptPaymentVoucher["OTHER"] = "other";
    DescriptionReceiptPaymentVoucher["TRANSFER_WITHDRAW"] = "transfer/withdraw";
    DescriptionReceiptPaymentVoucher["INTERNAL_TRANSFER"] = "internal_transfer";
})(DescriptionReceiptPaymentVoucher || (exports.DescriptionReceiptPaymentVoucher = DescriptionReceiptPaymentVoucher = {}));
var PaymentMethodReceiptPaymentVoucher;
(function (PaymentMethodReceiptPaymentVoucher) {
    PaymentMethodReceiptPaymentVoucher["CARD"] = "card";
    PaymentMethodReceiptPaymentVoucher["TRANSFER"] = "transfer";
    PaymentMethodReceiptPaymentVoucher["E_WALLET"] = "e-wallet";
})(PaymentMethodReceiptPaymentVoucher || (exports.PaymentMethodReceiptPaymentVoucher = PaymentMethodReceiptPaymentVoucher = {}));
var MethodReceiptPaymentVoucher;
(function (MethodReceiptPaymentVoucher) {
    MethodReceiptPaymentVoucher["CASH"] = "cash";
    MethodReceiptPaymentVoucher["BANK"] = "bank";
    MethodReceiptPaymentVoucher["E_WALLET"] = "e-wallet";
})(MethodReceiptPaymentVoucher || (exports.MethodReceiptPaymentVoucher = MethodReceiptPaymentVoucher = {}));
var StatusReceiptPaymentVoucher;
(function (StatusReceiptPaymentVoucher) {
    StatusReceiptPaymentVoucher["DONE"] = "done";
    StatusReceiptPaymentVoucher["CANCELLED"] = "cancelled";
})(StatusReceiptPaymentVoucher || (exports.StatusReceiptPaymentVoucher = StatusReceiptPaymentVoucher = {}));
var PrintTemplateType;
(function (PrintTemplateType) {
    PrintTemplateType["ORDER_PLACED"] = "order_placed";
    PrintTemplateType["INVOICE_GENERATED"] = "invoice_generated";
    PrintTemplateType["SHIPPING"] = "shipping";
    PrintTemplateType["RETURNED"] = "returned";
    PrintTemplateType["EXCHANGED"] = "exchanged";
    PrintTemplateType["PURCHASE_ORDER"] = "purchase_order";
    PrintTemplateType["RECEIVED"] = "received";
    PrintTemplateType["RETURN_TO_SUPPLIER"] = "return_to_supplier";
    PrintTemplateType["TRANSFERRED"] = "transferred";
    PrintTemplateType["RECEIPT_VOUCHER"] = "RECEIPT_VOUCHER";
    PrintTemplateType["PAYMENT_VOUCHER"] = "payment_voucher";
})(PrintTemplateType || (exports.PrintTemplateType = PrintTemplateType = {}));
var StatusInvoice;
(function (StatusInvoice) {
    StatusInvoice["COMPLETED"] = "completed";
    StatusInvoice["CANCELLED"] = "cancelled";
    StatusInvoice["PENDING"] = "pending";
})(StatusInvoice || (exports.StatusInvoice = StatusInvoice = {}));
var InvoiceType;
(function (InvoiceType) {
    InvoiceType["SALE"] = "sale";
    InvoiceType["REFUND"] = "refund";
})(InvoiceType || (exports.InvoiceType = InvoiceType = {}));
var PurchaseOrderPaymentMethod;
(function (PurchaseOrderPaymentMethod) {
    PurchaseOrderPaymentMethod["CASH"] = "cash";
    PurchaseOrderPaymentMethod["TRANSFER"] = "transfer";
    PurchaseOrderPaymentMethod["CARD"] = "card";
})(PurchaseOrderPaymentMethod || (exports.PurchaseOrderPaymentMethod = PurchaseOrderPaymentMethod = {}));
var PurchaseOrderStatus;
(function (PurchaseOrderStatus) {
    PurchaseOrderStatus["PENDING"] = "pending";
    PurchaseOrderStatus["COMPLETED"] = "completed";
    PurchaseOrderStatus["CANCELLED"] = "cancelled";
})(PurchaseOrderStatus || (exports.PurchaseOrderStatus = PurchaseOrderStatus = {}));
var PurchaseOrderDiscountType;
(function (PurchaseOrderDiscountType) {
    PurchaseOrderDiscountType["AMOUNT"] = "amount";
    PurchaseOrderDiscountType["PERCENT"] = "percent";
})(PurchaseOrderDiscountType || (exports.PurchaseOrderDiscountType = PurchaseOrderDiscountType = {}));
var ReceiptPaymentVoucherInvoiceType;
(function (ReceiptPaymentVoucherInvoiceType) {
    ReceiptPaymentVoucherInvoiceType["PURCHASE_ORDER_RECEIPT"] = "purchase_order_receipt";
    ReceiptPaymentVoucherInvoiceType["PURCHASE_RETURN_RECEIPT"] = "purchase_return_receipt";
    ReceiptPaymentVoucherInvoiceType["STOCK_TAKING"] = "stock_taking";
    ReceiptPaymentVoucherInvoiceType["FINE_TICKET"] = "fine_ticket";
    ReceiptPaymentVoucherInvoiceType["SALES_INVOICE"] = "sales_invoice";
})(ReceiptPaymentVoucherInvoiceType || (exports.ReceiptPaymentVoucherInvoiceType = ReceiptPaymentVoucherInvoiceType = {}));
var DiscardStatus;
(function (DiscardStatus) {
    DiscardStatus["CANCELLED"] = "cancelled";
    DiscardStatus["COMPLETED"] = "completed";
    DiscardStatus["PENDING"] = "pending";
})(DiscardStatus || (exports.DiscardStatus = DiscardStatus = {}));
var DiscardType;
(function (DiscardType) {
    DiscardType["CANCELLATION_VOUCHER"] = "cancellation_voucher";
    DiscardType["DISPATCH_VOUCHER"] = "dispatch_voucher";
})(DiscardType || (exports.DiscardType = DiscardType = {}));
var InventoryMovementEnum;
(function (InventoryMovementEnum) {
    InventoryMovementEnum["STOCKTAKE"] = "stocktake";
    InventoryMovementEnum["PURCHASE_RECEIPT"] = "purchase_receipt";
    InventoryMovementEnum["DISCARD"] = "discard";
    InventoryMovementEnum["DISCARD_SUPLLIER"] = "discard_supplier";
    InventoryMovementEnum["MANUAL"] = "manual";
    InventoryMovementEnum["STOCK_STRANFER"] = "stock_transfer";
    InventoryMovementEnum["PURCHASE_RETURN"] = "purchase_return";
    InventoryMovementEnum["WARRANTY"] = "warranty";
    InventoryMovementEnum["EXCHANGE"] = "exchange";
    InventoryMovementEnum["SYNC"] = "sync";
})(InventoryMovementEnum || (exports.InventoryMovementEnum = InventoryMovementEnum = {}));
var PurchaseReturnStatus;
(function (PurchaseReturnStatus) {
    PurchaseReturnStatus["DRAFT"] = "draft";
    PurchaseReturnStatus["RETURNED"] = "returned";
    PurchaseReturnStatus["CANCELLED"] = "cancelled";
})(PurchaseReturnStatus || (exports.PurchaseReturnStatus = PurchaseReturnStatus = {}));
var DiscountType;
(function (DiscountType) {
    DiscountType["AMOUNT"] = "amount";
    DiscountType["PERCENT"] = "percent";
})(DiscountType || (exports.DiscountType = DiscountType = {}));
var MaterialReceiptStatus;
(function (MaterialReceiptStatus) {
    MaterialReceiptStatus["PENDING"] = "pending";
    MaterialReceiptStatus["COMPLETED"] = "completed";
    MaterialReceiptStatus["CANCELLED"] = "cancelled";
})(MaterialReceiptStatus || (exports.MaterialReceiptStatus = MaterialReceiptStatus = {}));
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZW51bS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy91dGlscy9lbnVtLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLElBQVksY0FJWDtBQUpELFdBQVksY0FBYztJQUN4QixtQ0FBaUIsQ0FBQTtJQUNqQixtQ0FBaUIsQ0FBQTtJQUNqQixtQ0FBaUIsQ0FBQTtBQUNuQixDQUFDLEVBSlcsY0FBYyw4QkFBZCxjQUFjLFFBSXpCO0FBRUQsSUFBWSxjQUdYO0FBSEQsV0FBWSxjQUFjO0lBQ3hCLHVDQUFxQixDQUFBO0lBQ3JCLG1DQUFpQixDQUFBO0FBQ25CLENBQUMsRUFIVyxjQUFjLDhCQUFkLGNBQWMsUUFHekI7QUFDRCxJQUFZLFVBd0JYO0FBeEJELFdBQVksVUFBVTtJQUNwQiw2QkFBZSxDQUFBO0lBQ2YsaUNBQW1CLENBQUE7SUFDbkIscUNBQXVCLENBQUE7SUFDdkIscUNBQXVCLENBQUE7SUFDdkIsK0JBQWlCLENBQUE7SUFDakIsbUNBQXFCLENBQUE7SUFDckIsdUNBQXlCLENBQUE7SUFDekIsdURBQXlDLENBQUE7SUFDekMsdURBQXlDLENBQUE7SUFDekMsbUNBQXFCLENBQUE7SUFDckIsaUNBQW1CLENBQUE7SUFDbkIscUNBQXVCLENBQUE7SUFDdkIsaUNBQW1CLENBQUE7SUFDbkIscUNBQXVCLENBQUE7SUFDdkIsbUNBQXFCLENBQUE7SUFDckIsaUNBQW1CLENBQUE7SUFDbkIsbUNBQXFCLENBQUE7SUFDckIsbUNBQXFCLENBQUE7SUFDckIsaUNBQW1CLENBQUE7SUFDbkIsMkJBQWEsQ0FBQTtJQUNiLDZCQUFlLENBQUE7SUFDZix1Q0FBeUIsQ0FBQTtJQUN6QixrREFBb0MsQ0FBQTtBQUN0QyxDQUFDLEVBeEJXLFVBQVUsMEJBQVYsVUFBVSxRQXdCckI7QUFFRCxJQUFZLGtCQW1CWDtBQW5CRCxXQUFZLGtCQUFrQjtJQUM1QiwrQ0FBeUIsQ0FBQTtJQUN6Qiw2Q0FBdUIsQ0FBQTtJQUN2Qiw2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