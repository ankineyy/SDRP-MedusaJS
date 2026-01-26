"use strict";
// import { container } from "@medusajs/framework";
// import { z, ZodSchema } from "zod";
// import * as CryptoJS from "crypto-js";
// type ResponseType = "error" | "success" | "warning";
Object.defineProperty(exports, "__esModule", { value: true });
// interface Response<T> {
//   type: ResponseType;
//   statusCode: number;
//   data?: T;
//   message: string;
// }
// const formatResponse = (
//   response: any,
//   status: string,
//   code: number,
//   data: any,
//   message: string
// ) => {
//   return response.status(code).json({
//     result: status,
//     message: message,
//     data: data,
//   });
// };
// const parseZodValidator = (schema: z.ZodSchema<any>) => {
//   return (value: any) => {
//     const result = schema.safeParse(value);
//     if (!result.success) {
//       if ("error" in result) {
//         const formattedErrors = result.error.errors.map((err) => ({
//           field: err.path.join("."),
//           message: err.message,
//         }));
//         return { result: false, data: formattedErrors };
//       } else {
//         // This should never happen, but TypeScript doesn't know that
//         throw new Error("Unexpected result type");
//       }
//     }
//     return { result: true, data: result.data };
//   };
// };
// const EncryptBasic = (text: string, secretKey: string): string => {
//   const encrypted = CryptoJS.AES.encrypt(text, secretKey).toString();
//   return encrypted;
// };
// const DecryptBasic = (encryptedText: string, secretKey: string): string => {
//   const bytes = CryptoJS.AES.decrypt(encryptedText, secretKey);
//   return bytes.toString(CryptoJS.enc.Utf8);
// };
// const Encrypt = (text: string, secretKey: string): string => {
//   const encrypted = CryptoJS.AES.encrypt(text, secretKey).toString();
//   return base64UrlEncode(encrypted);
// };
// const Decrypt = (encryptedText: string, secretKey: string): string => {
//   const base64 = base64UrlDecode(encryptedText);
//   const bytes = CryptoJS.AES.decrypt(base64, secretKey);
//   return bytes.toString(CryptoJS.enc.Utf8);
// };
// const base64UrlEncode = (str: string): string => {
//   return CryptoJS.enc.Base64.parse(str)
//     .toString(CryptoJS.enc.Base64)
//     .replace(/\+/g, "-")
//     .replace(/\//g, "_")
//     .replace(/=+$/, "");
// };
// const base64UrlDecode = (str: string): string => {
//   let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
//   const pad = base64.length % 4;
//   if (pad) {
//     base64 += "=".repeat(4 - pad);
//   }
//   return base64;
// };
// const generateRandomCode = async ({
//   prefix = "",
//   length = 10,
//   table_name = "",
//   type = "mix1",
//   check_code_exists = false,
// }) => {
//   const charSets = {
//     alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
//     number: "0123456789",
//     mix1: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
//     mix2: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?",
//   };
//   const timestamp = Date.now(); // Get the current timestamp
//   if (!charSets[type]) {
//     throw new Error("Invalid type specified");
//   }
//   // loại mix sẽ sử dụng để tạo codecode
//   const characters = charSets[type];
//   // hàm tạo codecode
//   const generateCode = () => {
//     let result = "";
//     for (let i = 0; i < length; i++) {
//       result += characters.charAt(
//         Math.floor(Math.random() * characters.length)
//       );
//     }
//     return prefix + result + timestamp;
//   };
//   // tạo codecode
//   let code = generateCode();
//   // người dùng chủ động có muốn kiểm tra code được tạo ra với table_name được truyền vàovào
//   if (check_code_exists) {
//     const query = container.resolve("query");
//     while (true) {
//       const result = await query.graph({
//         entity: table_name,
//         fields: ["id"],
//         filters: { code },
//       });
//       if (!result.data || result.data.length === 0) {
//         // Nếu mã chưa tồn tại trong database, thoát vòng lặp và trả về mã đó
//         break;
//       }
//       // Nếu mã đã tồn tại, tạo mã mới và kiểm tra lại
//       code = generateCode();
//     }
//   }
//   return code;
// };
// const convertNumberToWords = (n: number): string => {
//   const units = ["", "nghìn", "triệu", "tỷ", "nghìn tỷ", "triệu tỷ"];
//   const digits = [
//     "không",
//     "một",
//     "hai",
//     "ba",
//     "bốn",
//     "năm",
//     "sáu",
//     "bảy",
//     "tám",
//     "chín",
//   ];
//   const readThreeDigits = (num: number): string => {
//     let str = num.toString().padStart(3, "0");
//     let hundred = parseInt(str[0]);
//     let ten = parseInt(str[1]);
//     let unit = parseInt(str[2]);
//     let result = [];
//     if (hundred > 0) {
//       result.push(digits[hundred] + " trăm");
//     }
//     if (ten > 0) {
//       if (ten === 1) {
//         result.push("mười");
//       } else {
//         result.push(digits[ten] + " mươi");
//       }
//     } else if (hundred > 0 && unit > 0) {
//       result.push("lẻ");
//     }
//     if (unit > 0) {
//       if (ten === 1 && unit === 5) {
//         result.push("lăm");
//       } else if (ten > 1 && unit === 1) {
//         result.push("mốt");
//       } else {
//         result.push(digits[unit]);
//       }
//     }
//     return result.join(" ").trim();
//   };
//   const splitNumber = (num: number): string[] => {
//     let numStr = num.toString();
//     let groups = [];
//     while (numStr.length > 0) {
//       groups.unshift(numStr.slice(-3));
//       numStr = numStr.slice(0, -3);
//     }
//     return groups;
//   };
//   if (n === 0) {
//     return "không";
//   }
//   let isNegative = n < 0;
//   n = Math.abs(n);
//   let groups = splitNumber(n);
//   let words = [];
//   for (let i = 0; i < groups.length; i++) {
//     let groupInt = parseInt(groups[i]);
//     if (groupInt > 0) {
//       words.push(
//         readThreeDigits(groupInt) + " " + units[groups.length - 1 - i]
//       );
//     }
//   }
//   let result = words.join(" ").trim();
//   if (isNegative) {
//     result = "âm " + result;
//   }
//   return result;
// };
// const formatCurrencyVND = (amount: number, showUnit = true): string => {
//   const formattedAmount = amount?.toLocaleString("vi-VN") ?? "";
//   return formattedAmount + (showUnit ? " đ" : "");
// };
// const generateId = (prefix: string): string => {
//   const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
//   let result = prefix;
//   for (let i = 0; i < 26; i++) {
//     result += chars.charAt(Math.floor(Math.random() * chars.length));
//   }
//   return result;
// };
// export {
//   formatResponse,
//   parseZodValidator,
//   EncryptBasic,
//   DecryptBasic,
//   Encrypt,
//   Decrypt,
//   base64UrlEncode,
//   base64UrlDecode,
//   generateRandomCode,
//   convertNumberToWords,
//   formatCurrencyVND,
//   generateId,
// };
// export const removeDiacriticsAndFormat = (text: string): string => {
//   return text
//     .toLowerCase() // Chuyển về chữ thường trước
//     .replace(/đ/g, "d") // Thay đ thành d
//     .replace(/Đ/g, "D") // Thay Đ thành D
//     .normalize("NFD") // Tách dấu ra khỏi chữ
//     .replace(/[\u0300-\u036f]/g, "") // Xóa hết dấu
//     .toUpperCase() // Chuyển thành chữ hoa
//     .replace(/[^A-Z0-9]/g, ""); // Chỉ giữ lại chữ cái và số
// };
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvdXRpbHMvaW5kZXgudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLG1EQUFtRDtBQUNuRCxzQ0FBc0M7QUFDdEMseUNBQXlDO0FBQ3pDLHVEQUF1RDs7QUFFdkQsMEJBQTBCO0FBQzFCLHdCQUF3QjtBQUN4Qix3QkFBd0I7QUFDeEIsY0FBYztBQUNkLHFCQUFxQjtBQUNyQixJQUFJO0FBRUosMkJBQTJCO0FBQzNCLG1CQUFtQjtBQUNuQixvQkFBb0I7QUFDcEIsa0JBQWtCO0FBQ2xCLGVBQWU7QUFDZixvQkFBb0I7QUFDcEIsU0FBUztBQUNULHdDQUF3QztBQUN4QyxzQkFBc0I7QUFDdEIsd0JBQXdCO0FBQ3hCLGtCQUFrQjtBQUNsQixRQUFRO0FBQ1IsS0FBSztBQUVMLDREQUE0RDtBQUM1RCw2QkFBNkI7QUFDN0IsOENBQThDO0FBQzlDLDZCQUE2QjtBQUM3QixpQ0FBaUM7QUFDakMsc0VBQXNFO0FBQ3RFLHVDQUF1QztBQUN2QyxrQ0FBa0M7QUFDbEMsZUFBZTtBQUNmLDJEQUEyRDtBQUMzRCxpQkFBaUI7QUFDakIsd0VBQXdFO0FBQ3hFLHFEQUFxRDtBQUNyRCxVQUFVO0FBQ1YsUUFBUTtBQUNSLGtEQUFrRDtBQUNsRCxPQUFPO0FBQ1AsS0FBSztBQUVMLHNFQUFzRTtBQUN0RSx3RUFBd0U7QUFDeEUsc0JBQXNCO0FBQ3RCLEtBQUs7QUFFTCwrRUFBK0U7QUFDL0Usa0VBQWtFO0FBQ2xFLDhDQUE4QztBQUM5QyxLQUFLO0FBRUwsaUVBQWlFO0FBQ2pFLHdFQUF3RTtBQUN4RSx1Q0FBdUM7QUFDdkMsS0FBSztBQUVMLDBFQUEwRTtBQUMxRSxtREFBbUQ7QUFDbkQsMkRBQTJEO0FBQzNELDhDQUE4QztBQUM5QyxLQUFLO0FBRUwscURBQXFEO0FBQ3JELDBDQUEwQztBQUMxQyxxQ0FBcUM7QUFDckMsMkJBQTJCO0FBQzNCLDJCQUEyQjtBQUMzQiwyQkFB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