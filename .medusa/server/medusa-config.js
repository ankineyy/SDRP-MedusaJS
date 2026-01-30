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
            storeCors: process.env.STORE_CORS,
            adminCors: process.env.ADMIN_CORS,
            authCors: process.env.AUTH_CORS,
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
            };
        },
    },
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWVkdXNhLWNvbmZpZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uL21lZHVzYS1jb25maWcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFBQSxxREFBaUU7QUFFakUsSUFBQSxlQUFPLEVBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxRQUFRLElBQUksYUFBYSxFQUFFLE9BQU8sQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFBO0FBRTdELE1BQU0sQ0FBQyxPQUFPLEdBQUcsSUFBQSxvQkFBWSxFQUFDO0lBQzVCLE9BQU8sRUFBRTtRQUNQO1lBQ0UsT0FBTyxFQUFFLDBCQUEwQjtZQUNuQyxPQUFPLEVBQUU7Z0JBQ1AsU0FBUyxFQUFFO29CQUNUO3dCQUNFLE9BQU8sRUFBRSx5QkFBeUI7d0JBQ2xDLEVBQUUsRUFBRSxlQUFlO3dCQUNuQixVQUFVLEVBQUUsSUFBSTt3QkFDaEIsT0FBTyxFQUFFOzRCQUNQLFFBQVEsRUFBRSxPQUFPLENBQUMsR0FBRyxDQUFDLFNBQVM7eUJBQ2hDO3FCQUNGO2lCQUNGO2FBQ0Y7U0FDRjtLQUVGO0lBQ0QsYUFBYSxFQUFFO1FBQ2IsV0FBVyxFQUFFLE9BQU8sQ0FBQyxHQUFHLENBQUMsWUFBWTtRQUNyQyxJQUFJLEVBQUU7WUFDSixTQUFTLEVBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxVQUFXO1lBQ2xDLFNBQVMsRUFBRSxPQUFPLENBQUMsR0FBRyxDQUFDLFVBQVc7WUFDbEMsUUFBUSxFQUFFLE9BQU8sQ0FBQyxHQUFHLENBQUMsU0FBVTtZQUNoQyxTQUFTLEVBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxVQUFVLElBQUksYUFBYTtZQUNsRCxZQUFZLEVBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxhQUFhLElBQUksYUFBYTtZQUN4RCxtQkFBbUIsRUFBRTtnQkFDbkIsSUFBSSxFQUFFLENBQUMsV0FBVyxFQUFFLEtBQUssQ0FBQztnQkFDMUIsUUFBUSxFQUFFLENBQUMsV0FBVyxFQUFFLEtBQUssQ0FBQzthQUMvQjtZQUNELFdBQVcsRUFBRTtnQkFDWCxPQUFPLEVBQUUsSUFBSTtnQkFDYixLQUFLLEVBQUUsQ0FBQztnQkFDUixRQUFRLEVBQUUsQ0FBQztnQkFDWCxTQUFTLEVBQUUsSUFBSTthQUNoQjtTQUNGO1FBQ0QsVUFBVSxFQUFFLFFBQVE7UUFDcEIscUJBQXFCLEVBQUU7WUFDckIsVUFBVSxFQUFFO2dCQUNWLEdBQUcsRUFBRTtvQkFDSCxrQkFBa0IsRUFBRSxLQUFLO2lCQUMxQjthQUNGO1NBQ0Y7S0FDRjtJQUNELEtBQUssRUFBRTtRQUNMLFVBQVUsRUFBRSxPQUFPLENBQUMsR0FBRyxDQUFDLGtCQUFrQjtRQUMxQyxJQUFJLEVBQUUsQ0FBQyxNQUFNLEVBQUUsRUFBRTtZQUNmLE9BQU87Z0JBQ0wsR0FBRyxNQUFNO2dCQUNULE1BQU0sRUFBRTtvQkFDTixHQUFHLE1BQU0sQ0FBQyxNQUFNO29CQUNoQixZQUFZLEVBQUU7d0JBQ1osV0FBVzt3QkFDWCxZQUFZO3dCQUNaLFdBQVc7d0JBQ1gsK0JBQStCLEVBQUUsb0JBQW9CO3FCQUN0RDtpQkFDRjthQUNGLENBQUE7UUFDSCxDQUFDO0tBQ0Y7Q0FDRixDQUFDLENBQUEifQ==