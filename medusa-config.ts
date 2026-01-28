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
    },

  ],
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS || "http://localhost:5173,http://localhost:9000,https://docs.medusajs.com,http://localhost:3000,https://medusa-be-dev.teknix.services,https://sdrp-bridge-stg.teknix.services,https://sdrp.vercel.app",
      adminCors: process.env.ADMIN_CORS || "http://localhost:5173,http://localhost:9000,https://docs.medusajs.com,http://localhost:3000,https://medusa-be-dev.teknix.services,https://sdrp-bridge-stg.teknix.services,https://sdrp.vercel.app",
      authCors: process.env.AUTH_CORS || "http://localhost:5173,http://localhost:9000,https://docs.medusajs.com,http://localhost:3000,https://medusa-be-dev.teknix.services,https://sdrp-bridge-stg.teknix.services,https://sdrp.vercel.app",
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
      authMethodsPerActor: {
        user: ["emailpass", "tma"],
        customer: ["emailpass","tma"],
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
       ssl: false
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
          hmr: {
            // HMR websocket port inside container
            port: 5173,
            // Port browser connects to (exposed in docker-compose.yml)
            clientPort: 5173,
          },
          host: "0.0.0.0",
          
        },
        
      }
    },
  },

})
