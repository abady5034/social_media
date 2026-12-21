import crypto from "crypto";
import { env } from "../../config/env.service.js";

export const encrypting = ({ data }: { data: unknown }): string => {
  let key = Buffer.from(env.encKey, "hex") as Buffer;
  const iv = crypto.randomBytes(env.envIvLength);
  const cipher = crypto.createCipheriv(env.encAlgo, key, iv);
  let encrypted = cipher.update(String(data), "utf-8", "hex");
  encrypted += cipher.final("hex");
  return `${iv.toString("hex")}::${encrypted}`;
};

export const decrypting = ({ data }: { data: string }): string => {
  let [iv, cipher] = String(data).split("::") as [
    string | Buffer<ArrayBuffer>,
    string,
  ];
  iv = Buffer.from(iv as string, "hex");
  let key = Buffer.from(env.encKey, "hex");
  let plainText = crypto.createDecipheriv(env.encAlgo, key, iv);
  let result = plainText.update(cipher, "hex", "utf-8");
  result += plainText.final("utf-8");
  return result;
};
