// import { container } from "@medusajs/framework";
// import { z, ZodSchema } from "zod";
// import * as CryptoJS from "crypto-js";
// type ResponseType = "error" | "success" | "warning";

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

const generateHandle = (name: string) => {
    const slug = name.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    const timestamp = Date.now();
    return `${slug}-${timestamp}`;
};

export {
    generateHandle
};