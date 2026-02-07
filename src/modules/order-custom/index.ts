import { Module } from "@medusajs/utils";
import OrderCustomService from "./order-custom.service";

export const ORDER_CUSTOM_MODULE = "order_custom_module";

export default Module(ORDER_CUSTOM_MODULE, {
    service: OrderCustomService,
});
