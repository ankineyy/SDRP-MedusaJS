import { model } from "@medusajs/framework/utils"
import { SystemNotificationChannel } from "../enum";

const SystemNotifications = model.define("system_notifications", {
    id: model.id().primaryKey(),
    title: model.text(),
    content: model.text(),
    type: model.text(),  // loại thông báo warning_stock,... 
    channel: model.enum(SystemNotificationChannel), // pos, app
    is_read: model.boolean().default(false), // đã đọc hay chưa
    metadata: model.json().nullable(), // thông tin thêm
    product_data: model.json().nullable(), // thông tin sản phẩm liên quan
}).indexes([
    {
        on: ["title", "content"],
    }
])

export default SystemNotifications

export interface ISystemNotifications {
    id: string;
    title: string;
    content: string;
    type: string;
    is_read: boolean;
    metadata: Record<string, any>;
    product_data: Record<string, any>;
}