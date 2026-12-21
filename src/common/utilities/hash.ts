import bcrypt from "bcrypt";
import { env } from "../../config/env.service.js";

export const generateHash = async ({
  plaintext,
  salt = env.salt,
}: {
  plaintext: string;
  salt?: number;
}) => {
  let hash = await bcrypt.hash(plaintext, salt);
  return hash;
};

export const compareHash = async ({
  plaintext,
  hashText,
}: {
  plaintext: string;
  hashText: string;
}) => {
  let isCompare = await bcrypt.compare(plaintext, hashText);
  return isCompare;
};
