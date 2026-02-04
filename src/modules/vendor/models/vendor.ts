import { model } from "@medusajs/framework/utils"

const Vendor = model.define("vendor", {
    id: model.id().primaryKey(),
    handle: model.text().unique(),
    name: model.text(),
    logo: model.text().nullable(),
    address: model.text().nullable(),
    email: model.text(),
    phone: model.text().nullable(),
    tax_code: model.text().nullable(),
    metadata: model.json().default({}),
})

export default Vendor