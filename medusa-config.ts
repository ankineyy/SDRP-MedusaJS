import { loadEnv, defineConfig } from '@medusajs/framework/utils'

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

module.exports = defineConfig({
  modules: [
    {
      resolve: "@medusajs/medusa/caching",
      options: {
        providers: [
          {
            resolve: "@medusajs/caching-redis",
            id: "caching-redis",
            is_default: true,
            options: {
              redisUrl: process.env.REDIS_URL,
            },
          },
        ],
      },
    }, {
      resolve: "@medusajs/medusa/file",
      options: {
        providers: [
          {
            resolve: "@medusajs/medusa/file-s3",
            id: "s3",
            options: {
              file_url: process.env.S3_FILE_URL,      // base URL public file (R2 public URL / domain)
              access_key_id: process.env.S3_ACCESS_KEY_ID,
              secret_access_key: process.env.S3_SECRET_ACCESS_KEY,
              region: "auto",                         // Cloudflare R2 dùng "auto" [[S3 options](https://docs.medusajs.com/resources/infrastructure-modules/file/s3#register-the-s3-file-module)]
              bucket: process.env.S3_BUCKET,
              endpoint: process.env.S3_ENDPOINT,      // dạng https://<accountid>.r2.cloudflarestorage.com
              // có thể thêm các option khác nếu cần
            },
          },
        ],
      },
    },
    {
      resolve: "./src/modules/system-notifications",
    },
    {
      resolve: "./src/modules/ably",
    },
    {
      resolve: "./src/modules/subscribers",
    },
    {
      resolve: "./src/modules/product-custom/variant-custom"
    },
    {
      resolve: "./src/modules/vendor"
    }
  ],
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
      authMethodsPerActor: {
        user: ["emailpass", "tma"],
        customer: ["emailpass", "tma"],
      },
      compression: {
        enabled: true,
        level: 6,
        memLevel: 8,
        threshold: 1024,
      }
    },
    workerMode: "shared",
    databaseDriverOptions: {
      connection: {
        ssl: {
          rejectUnauthorized: false,
        },
      },
    }
  },
  admin: {
    backendUrl: process.env.MEDUSA_BACKEND_URL,
    vite: (config) => {
      return {
        ...config,
        server: {
          ...config.server,
          allowedHosts: [
            "localhost",
            ".localhost",
            "127.0.0.1",
            "medusa-be-dev.teknix.services", // thêm host của bạn
          ],
        },
      }
    },
  },

})