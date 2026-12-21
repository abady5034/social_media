import jwt, { JwtPayload } from "jsonwebtoken";
import crypto from "crypto"
import { env } from "../../config/env.service.js";
import { RoleEnum } from "../Enum/role.enum.js";
import { BadRequestException, IUser, redis } from "../index.js";

export const generateToken = ({
  user,
  issuer,
}: {
  user: IUser;
  issuer: string;
}) => {
  let signature: string;
  let refreshSignature: string;
  let aud: string;
  let jwtid: string = crypto.randomUUID()
  switch (user.role) {
    case RoleEnum.admin:
      signature = env.adminAccessSign;
      refreshSignature = env.adminRefreshSign;
      aud = "user";
      break;
    default:
      signature = env.userAccessSign;
      refreshSignature = env.userRefreshSign;
      aud = "admin";
      break;
  }
  let accessToken = jwt.sign({ id: user._id }, signature, {
    expiresIn: env.accessExpire,
    audience: aud,
    issuer,
    jwtid
  });
  let refreshToken = jwt.sign({ id: user._id }, refreshSignature, {
    expiresIn: env.refreshExpire,
    audience: aud,
    issuer,
    jwtid
  });
  return { accessToken, refreshToken };
};

export const rotateToken = async ({
  refreshToken,
  issuer,
}: {
  refreshToken: string;
  issuer: string;
}): Promise<string> => {
  let decoded = jwt.decode(refreshToken) as JwtPayload;
  if (await redis.exists({ key: redis.getRevokeKey(decoded.id, decoded.jti as string) })) throw new BadRequestException({ message: "Token Revoked" })
  let signature: string;
  let aud: string;
  switch (decoded.aud) {
    case RoleEnum.admin:
      signature = env.adminAccessSign;
      aud = "admin";
      break;
    default:
      signature = env.userAccessSign;
      aud = "user";
      break;
  }
  let accessToken = jwt.sign({ id: decoded.id }, signature, {
    expiresIn: env.accessExpire,
    audience: aud,
    issuer,
  });

  return accessToken;
};

export const revokeToken = async (token: string) => {
  let data = jwt.decode(token) as JwtPayload //iat = 10:00
  let nowSec = Math.ceil(Date.now() / 1000) as number //now = 10:30
  let iat = nowSec - (data.iat as number) //10:30 - 10:00 ==> 00:30
  let ttl = env.refreshExpire - iat  // 00:60
  redis.set({ key: redis.getRevokeKey((data.id as string), (data.jti as string)), value: 1, ttl })
}

export const newToken = async ({ user, issuer, sub }: { user: IUser, issuer?: string, sub?: string }) => {
  let token = jwt.sign({ id: user._id }, env.newTokenSign, {
    subject: sub,
    expiresIn: env.newTokenExpire,
    issuer,
    jwtid: crypto.randomUUID()

  }) as string
  return token
}

export const confirmNewToken = async ({ user, token }: { user: IUser, token: string }) => {
  try {
    let decoded = jwt.verify(token, env.newTokenSign)
    return decoded
  } catch (error) {
    throw new BadRequestException({ message: `Error : ${error}` })
  }
}




































