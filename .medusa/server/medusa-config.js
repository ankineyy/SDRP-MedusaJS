"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@medusajs/framework/utils");
(0, utils_1.loadEnv)(process.env.NODE_ENV || 'development', process.cwd());
module.exports = (0, utils_1.defineConfig)({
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
            };
        },
    },
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWVkdXNhLWNvbmZpZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uL21lZHVzYS1jb25maWcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFBQSxxREFBaUU7QUFFakUsSUFBQSxlQUFPLEVBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxRQUFRLElBQUksYUFBYSxFQUFFLE9BQU8sQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFBO0FBRTdELE1BQU0sQ0FBQyxPQUFPLEdBQUcsSUFBQSxvQkFBWSxFQUFDO0lBQzVCLE9BQU8sRUFBRTtRQUNWO1lBQ0ssT0FBTyxFQUFFLDBCQUEwQjtZQUNuQyxPQUFPLEVBQUU7Z0JBQ1AsU0FBUyxFQUFFO29CQUNUO3dCQUNFLE9BQU8sRUFBRSx5QkFBeUI7d0JBQ2xDLEVBQUUsRUFBRSxlQUFlO3dCQUNuQixVQUFVLEVBQUUsSUFBSTt3QkFDaEIsT0FBTyxFQUFFOzRCQUNQLFFBQVEsRUFBRSxPQUFPLENBQUMsR0FBRyxDQUFDLFNBQVM7eUJBQ2hDO3FCQUNGO2lCQUNGO2FBQ0Y7U0FDRjtLQUVGO0lBQ0QsYUFBYSxFQUFFO1FBQ2IsV0FBVyxFQUFFLE9BQU8sQ0FBQyxHQUFHLENBQUMsWUFBWTtRQUNyQyxJQUFJLEVBQUU7WUFDSixTQUFTLEVBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxVQUFVLElBQUksbU1BQW1NO1lBQ3hPLFNBQVMsRUFBRSxPQUFPLENBQUMsR0FBRyxDQUFDLFVBQVUsSUFBSSxtTUFBbU07WUFDeE8sUUFBUSxFQUFFLE9BQU8sQ0FBQyxHQUFHLENBQUMsU0FBUyxJQUFJLG1NQUFtTTtZQUN0TyxTQUFTLEVBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxVQUFVLElBQUksYUFBYTtZQUNsRCxZQUFZLEVBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxhQUFhLElBQUksYUFBYTtZQUN4RCxtQkFBbUIsRUFBRTtnQkFDbkIsSUFBSSxFQUFFLENBQUMsV0FBVyxFQUFFLEtBQUssQ0FBQztnQkFDMUIsUUFBUSxFQUFFLENBQUMsV0FBVyxFQUFDLEtBQUssQ0FBQzthQUM5QjtZQUNELFdBQVcsRUFBRTtnQkFDWCxPQUFPLEVBQUUsSUFBSTtnQkFDYixLQUFLLEVBQUUsQ0FBQztnQkFDUixRQUFRLEVBQUUsQ0FBQztnQkFDWCxTQUFTLEVBQUUsSUFBSTthQUNoQjtTQUNGO1FBQ0QsVUFBVSxFQUFFLFFBQVE7UUFDcEIscUJBQXFCLEVBQUU7WUFDckIsVUFBVSxFQUFFO2dCQUNYLEdBQUcsRUFBRSxLQUFLO2FBQ1Y7U0FDRjtLQUNGO0lBQ0QsS0FBSyxFQUFFO1FBQ0wsVUFBVSxFQUFFLE9BQU8sQ0FBQyxHQUFHLENBQUMsa0JBQWtCO1FBQzFDLElBQUksRUFBRSxDQUFDLE1BQU0sRUFBRSxFQUFFO1lBQ2YsT0FBTztnQkFDTCxHQUFHLE1BQU07Z0JBQ1QsTUFBTSxFQUFFO29CQUNOLEdBQUcsTUFBTSxDQUFDLE1BQU07b0JBQ2hCLFlBQVksRUFBRTt3QkFDWixXQUFXO3dCQUNYLFlBQVk7d0JBQ1osV0FBVzt3QkFDWCwrQkFBK0IsRUFBRSxvQkFBb0I7cUJBQ3REO29CQUNELEdBQUcsRUFBRTt3QkFDSCxzQ0FBc0M7d0JBQ3RDLElBQUksRUFBRSxJQUFJO3dCQUNWLDJEQUEyRDt3QkFDM0QsVUFBVSxFQUFFLElBQUk7cUJBQ2pCO29CQUNELElBQUksRUFBRSxTQUFTO2lCQUVoQjthQUVGLENBQUE7UUFDSCxDQUFDO0tBQ0Y7Q0FFRixDQUFDLENBQUEifQ==