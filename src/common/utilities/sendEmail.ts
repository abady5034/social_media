import nodemailer from "nodemailer";
import { env } from "../../config/env.service.js";
import { emailTemplate, RecipientsType } from "../index.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.appEmail,
    pass: env.appPassword,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export const sendOtpEmail = async ({
  recipients,
  otp,
  purpose,
  expireIn = 5,
}: {
  recipients: RecipientsType;
  otp: number;
  purpose: string;
  expireIn?: number;
}) => {
  try {
    const info = await transporter.sendMail({
      from: `"ABADY Blog" <${env.appEmail}>`,
      ...recipients,
      subject: `ABADY - ${purpose}`,
      html: emailTemplate({ purpose, otp, expireIn }),
      attachments: [
        {
          filename: "logo.png",
          path: "./src/common/assets/logo.png",
          cid: "brand-logo",
        },
      ],
    });
    console.log(" Email sent successfully:", info.messageId);
  } catch (error) {
    console.error("Email sending failed:", error);
  }
};
