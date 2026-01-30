import { Module } from "@medusajs/utils"
import SubscribersService from "./subscribers.service"

export const SUBSCRIBERS_MODULE = "subscribersModule"

export default Module(SUBSCRIBERS_MODULE, {
    service: SubscribersService,
})
