import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(`./.env`) });

const port = Number(process.env.PORT) as number;
const dbUrl = process.env.DATABASE_URI as string;
const redisUrl = process.env.URI_Redis as string;
const mood = process.env.MOOD as string;
const salt = Number(process.env.SALT) as number;
const adminAccessSign = process.env.ADMIN_ACCESS_SIGNATURE as string;
const adminRefreshSign = process.env.ADMIN_REFRESH_SIGNATURE as string;
const userAccessSign = process.env.USER_ACCESS_SIGNATURE as string;
const userRefreshSign = process.env.USER_REFRESH_SIGNATURE as string;
const newTokenSign = process.env.TOKEN_SIGNATURE as string
const accessExpire = Number(process.env.ACCESS_EX) as number;
const refreshExpire = Number(process.env.REFRESH_EX) as number;
const newTokenExpire = Number(process.env.TOKEN_EX) as number
const encAlgo = process.env.ENC_ALGO as string;
const encKey = process.env.ENV_KEY as string;
const envIvLength = Number(process.env.ENC_IV_LENGTH) as number;
const appEmail = process.env.APP_EMAIL as string;
const appPassword = process.env.APP_PASSWORD as string;
const origin = process.env.ORIGIN as string;
const maxTries = Number(process.env.MAX_TRIES) as number
const aws_region = process.env.AWS_REGION as string
const aws_access_Key = process.env.AWS_ACCESS_KEY_ID as string
const aws_secret_access = process.env.AWS_SECRET_ACCESS_KEY as string
const s3_bucket_name = process.env.S3_BUCKET_NAME as string

export const env = {
  port,
  dbUrl,
  redisUrl,
  mood,
  salt,
  adminAccessSign,
  adminRefreshSign,
  userAccessSign,
  userRefreshSign,
  newTokenSign,
  accessExpire,
  refreshExpire,
  newTokenExpire,
  encAlgo,
  encKey,
  envIvLength,
  appEmail,
  appPassword,
  origin,
  maxTries,
  aws_region,
  aws_access_Key,
  aws_secret_access,
  s3_bucket_name
};
