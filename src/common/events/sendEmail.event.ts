import { EventEmitter } from "node:events";
import { RecipientsType, sendOtpEmail } from "../index.js";

export const emailEvents = new EventEmitter();

emailEvents.on(
  "sendOtpEmail",
  async ({
    recipients,
    purpose,
    otp,
    expireIn = 5,
  }: {
    recipients: RecipientsType;
    purpose: string;
    otp: number;
    expireIn?: number;
  }) => {
    await sendOtpEmail({
      recipients,
      otp,
      purpose,
      expireIn,
    });
  },
);
