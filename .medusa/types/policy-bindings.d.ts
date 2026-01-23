declare module '@medusajs/framework/utils' {
  /**
   * RBAC Resource registry with lowercase keys for type-safe access.
   * All resource names are normalized to lowercase.
   * 
   * @example
   * import { PolicyResource } from '@medusajs/framework/utils'
   * 
   * const productResource = PolicyResource.product // "product"
   * const apiKeyResource = PolicyResource.api_key // "api-key"
   */
  export const Resource: {

  }

  /**
   * RBAC Operation registry with lowercase keys for type-safe access.
   * All operation names are normalized to lowercase.
   * 
   * @example
   * import { PolicyOperation } from '@medusajs/framework/utils'
   * 
   * const readOp = PolicyOperation.read // "read"
   */
  export const Operation: {
    readonly read: "read"
    readonly write: "write"
    readonly update: "update"
    readonly delete: "delete"
    readonly *: "*"
  }

  /**
   * RBAC Policy registry with all defined policies.
   * Maps policy names to their resource and operation pairs.
   * 
   * @example
   * import { Policy } from '@medusajs/framework/utils'
   * 
   * const readProduct = Policy.ReadProduct
   * // { resource: "product", operation: "read" }
   */
  export const Policy: {}
}