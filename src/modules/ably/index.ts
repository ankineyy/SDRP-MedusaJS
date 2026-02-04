import { Module } from "@medusajs/utils"
import AblyService from "./ably.service"

export const ABLY_MODULE = "ablyModule"

export default Module(ABLY_MODULE, {
    service: AblyService,
})
