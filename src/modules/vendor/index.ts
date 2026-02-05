import { Module } from "@medusajs/framework/utils"
import VendorService from "./vendor.service"
import loader from "./loaders"

export const VENDOR_MODULE = "vendor_module"

export default Module(VENDOR_MODULE, {
    service: VendorService,
    loaders: [loader],
})  