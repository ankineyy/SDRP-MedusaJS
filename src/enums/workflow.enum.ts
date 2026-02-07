export enum WorkflowName {
    CREATE_VENDOR_SALE_CHANNEL = "create-vendor-sale-channel",
    CREATE_VENDOR_STOCK_LOCATION = "create-vendor-stock-location",
    CREATE_VENDOR_PRODUCT_CATEGORY = "create-vendor-product-category",
    CREATE_VENDOR_PRODUCT_TAG = "create-vendor-product-tag",
    CREATE_VENDOR_PRODUCT_TYPE = "create-vendor-product-type",
    ADD_ITEMS_DRAFT_ORDER = "add-items-draft-order",
    UPDATE_ITEMS_DRAFT_ORDER = "update-items-draft-order",
    REMOVE_ITEMS_DRAFT_ORDER = "remove-items-draft-order",
    CREATE_VENDOR_CUSTOMER_GROUP = "create-vendor-customer-group",
}

export enum WorkflowStepName {
    CREATE_PRODUCT_CATEGORY_STEP = "create-product-category-step",
    LINK_VENDOR_PRODUCT_CAETGORY_STEP = "link-vendor-product-category-step",
    CREATE_SALES_CHANNEL_STEP = "create-sales-channel-step",
    LINK_VENDOR_SALES_CHANNEL_STEP = "link-vendor-sales-channel-step",
    CREATE_STOCK_LOCATION_STEP = "create-stock-location-step",
    LINK_VENDOR_STOCK_LOCATION_STEP = "link-vendor-stock-location-step",
    CREATE_PRODUCT_TAG_STEP = "create-product-tag-step",
    LINK_VENDOR_PRODUCT_TAG_STEP = "link-vendor-product-tag-step",
    CREATE_PRODUCT_TYPE_STEP = "create-product-type-step",
    LINK_VENDOR_PRODUCT_TYPE_STEP = "link-vendor-product-type-step",
    BEGIN_DRAFT_ORDER_EDIT_STEP = "begin-draft-order-edit-step",
    DRAFT_ORDER_ADD_ITEMS_STEP = "draft-order-add-items-step",
    DRAFT_ORDER_UPDATE_ITEMS_STEP = "draft-order-update-items-step",
    DRAFT_ORDER_REMOVE_ITEMS_STEP = "draft-order-remove-items-step",
    DRAFT_ORDER_CONFIRM_EDIT_STEP = "draft-order-confirm-edit-step",
    LINK_VENDOR_CUSTOMER_GROUP_STEP = "link-vendor-customer-group-step",
}

export enum DraftOrderActionType {
    ITEM_ADD = "ITEM_ADD",
    ITEM_UPDATE = "ITEM_UPDATE",
}