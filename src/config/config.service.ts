import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve("./src/config/.env.dev") });

function getEnv(key: string): string {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing env variable: ${key}`);
  }

  return value;
}

export const PORT = getEnv("PORT");
export const DB_URI = getEnv("DB_URI");
export const REDIS_URI = getEnv("REDIS_URI");
export const SALT = getEnv("SALT");
// ENTYPTION
export const ENC_KEY = getEnv("ENC_KEY");

//TOKEN
//USER
export const TOKEN_ACCESS_USER_SECRET_KEY = getEnv("TOKEN_ACCESS_USER_SECRET_KEY");
export const TOKEN_REFRESH_USER_SECRET_KEY = getEnv("TOKEN_REFRESH_USER_SECRET_KEY");
//ADMIN
export const TOKEN_ACCESS_ADMIN_SECRET_KEY = getEnv("TOKEN_ACCESS_ADMIN_SECRET_KEY");
export const TOKEN_REFRESH_ADMIN_SECRET_KEY = getEnv("TOKEN_REFRESH_ADMIN_SECRET_KEY");


//EXPIRES
export const ACCESS_EXPIRES = getEnv("ACCESS_EXPIRES");
export const REFRESH_EXPIRES = getEnv("REFRESH_EXPIRES");

//SOCIAL LOGIN
export const CLIENT_ID = getEnv("CLIENT_ID");

// SENDING EMAILS
export const USER_EMAIL = getEnv("USER_EMAIL");
export const USER_PASSWORD = getEnv("USER_PASSWORD");

//WHILE LIST
export const WHILE_LIST = getEnv("WHILE_LIST").split(",");

