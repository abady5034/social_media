import crypto from "crypto";
import {
  BadRequestException,
  decrypting,
  emailEvents,
  encrypting,
  RecipientsType,
  redis,
  triesKey,
} from "../index";

export const sendOTP = async ({
  userId,
  recipients,
  purpose,
  expireIn = 5,
}: {
  userId: string;
  recipients: RecipientsType;
  purpose: string;
  expireIn?: number;
}) => {
  let userKey = redis.getUserOTPKey(userId);
  if (await redis.exists({ key: userKey }))
    throw new BadRequestException({
      message: "There is a OTP \nCheck your email",
    });
  let otp = crypto.randomInt(99999, 1000000);
  let otpEnc = encrypting({ data: otp });
  emailEvents.emit("sendOtpEmail", {
    recipients,
    otp,
    purpose,
    expireIn,
  });
  await redis.set({ key: userKey, value: otpEnc, ttl: expireIn });
};

export const confirmOTP = async ({
  otp,
  userId,
}: {
  otp: number;
  userId: string;
}) => {
  let userKey = redis.getUserOTPKey(userId);
  if (!(await redis.exists({ key: userKey })))
    throw new BadRequestException({ message: "OTP Not Found" });
  let otpDenc = decrypting({ data: await redis.get({ key: userKey }) });
  if (String(otp) !== otpDenc) {
    triesKey(userId)
    throw new BadRequestException({ message: "OTP Wrong" });
  }
  await redis.del({ key: userKey });
};
