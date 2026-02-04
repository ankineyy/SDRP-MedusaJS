// src/subscribers/cart-created.ts
import { SubscriberArgs, type SubscriberConfig } from "@medusajs/framework"

export default async function cartCreatedHandler({
    event: { data },
    container,
}: SubscriberArgs<{ id: string }>) {
    const logger = container.resolve("logger")
}

export const config: SubscriberConfig = {
    event: "cart.created",
}