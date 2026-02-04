import SystemNotificationsService from "./system-notifications.service"
import { Module } from "@medusajs/framework/utils"

export const SYSTEM_NOTIFICATIONS_MODULE = "system_notifications_module"

export default Module(SYSTEM_NOTIFICATIONS_MODULE, {
    service: SystemNotificationsService,
})  