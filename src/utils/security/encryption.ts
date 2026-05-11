import crypto from "crypto";
import { ENC_KEY } from "../../config/config.service";

const IV_LENGTH = 16;

// 32 bytes لازم يكون aes-256 بانظبط لـ
const ENCRYPTION_SECRET_KEY: Buffer = Buffer.from(ENC_KEY, "utf-8");

if (ENCRYPTION_SECRET_KEY.length !== 32) {
    throw new Error("Encryption key must be 32 bytes for aes-256-cbc");
}

// 🔒 Encrypt
export const encrypt = async (text: string): Promise<string> => {
    const iv: Buffer = crypto.randomBytes(IV_LENGTH);

    const cipher = crypto.createCipheriv(
        "aes-256-cbc",
        ENCRYPTION_SECRET_KEY,
        iv,
    );

    let encryptedData: string = cipher.update(text, "utf8", "hex");
    encryptedData += cipher.final("hex");

    return `${iv.toString("hex")}:${encryptedData}`;
};

// 🔓 Decrypt
export const decrypt = async (encryptedData: string): Promise<string> => {
    const [ivHex, encryptedText] = encryptedData.split(":");

    if (!ivHex || !encryptedText) {
        throw new Error("Invalid encrypted data format");
    }

    const iv: Buffer = Buffer.from(ivHex, "hex");

    const decipher = crypto.createDecipheriv(
        "aes-256-cbc",
        ENCRYPTION_SECRET_KEY,
        iv,
    );
    let decryptedData: string = decipher.update(encryptedText, "hex", "utf8");
    decryptedData += decipher.final("utf8");

    return decryptedData;
};