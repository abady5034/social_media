import z from "zod";
import { GenderEnum, RoleEnum, getErrorMessage, regex } from "../../common/index";

export let signUpSchema = {
  body: (lang: string) =>
    z
      .object({
        name: z.string(),
        email: z.email().trim().toLowerCase(),
        password: z.string().min(6),
        confirmPassword: z.string(),
        age: z.number(),
        gender: z.enum(GenderEnum),
        role: z.enum(RoleEnum).optional().default(RoleEnum.user),
        phoneNumber: z.string().optional(),
      })
      .superRefine((data, ctx) => {
        //Email
        if (!regex.email.test(data.email)) {
          ctx.addIssue({
            code: "custom",
            message: getErrorMessage("invalidEmail", lang),
            path: ["email"],
          });
        }
        //Phone Number
        if (data.phoneNumber && !regex.phoneNumber.test(data.phoneNumber)) {
          ctx.addIssue({
            code: "custom",
            message: getErrorMessage("phoneErrors", lang),
            path: ["phoneNumber"],
          });
        }
        //Confirm Password
        if (data.confirmPassword !== data.password) {
          ctx.addIssue({
            code: "custom",
            message: getErrorMessage("confirmPassword", lang),
            path: ["confirmPassword"],
          });
        }
        //Password (Length)
        if (data.password.length < 8) {
          ctx.addIssue({
            code: "custom",
            message: getErrorMessage("minLengthPassword", lang),
            path: ["passowrd"],
          });
        }
        // Password (Uppercase)
        if (!regex.upperCasePassword.test(data.password)) {
          ctx.addIssue({
            code: "custom",
            message: getErrorMessage("upperCasePassword", lang),
            path: ["password"],
          });
        }
        // Password (Lowercase)
        if (!regex.lowerCasePassword.test(data.password)) {
          ctx.addIssue({
            code: "custom",
            message: getErrorMessage("lowerCasePassword", lang),
            path: ["password"],
          });
        }
        // Password (Special Character)
        if (!regex.specialPassword.test(data.password)) {
          ctx.addIssue({
            code: "custom",
            message: getErrorMessage("specialPassword", lang),
            path: ["password"],
          });
        }
        // Password (Number)
        if (!regex.numberPassword.test(data.password)) {
          ctx.addIssue({
            code: "custom",
            message: getErrorMessage("numberPassword", lang),
            path: ["password"],
          });
        }
        // Age Validation
        if (data.age < 18 || data.age > 60) {
          ctx.addIssue({
            code: "custom",
            message: getErrorMessage("numberPassword", lang),
            path: ["password"],
          });
        }
      }),
};

export let verifyAccountSchema = {
  body: (lang: string) => z.object({
    otp: z.number().min(6).max(5),
    email: z.email(),
    token: z.jwt({ alg: "HS256" })
  })
}

export type VerifyAccountDTO = z.infer<ReturnType<typeof verifyAccountSchema.body>>

export let resendOtpSchema = {
  body: (lang: string) => z.object({
    email: z.email()
  })
}

export type ResendOtpDTO = z.infer<ReturnType<typeof resendOtpSchema.body>>

export const loginSchema = {
  body: (lang: string) => z.object({
    email: z.email(),
    password: z.string()
  })
}

export type LoginDTO = z.infer<ReturnType<typeof loginSchema.body>>

export const loginConfirmSchema = {
  body: (lang: string) => z.object({
    email: z.email(),
    otp: z.number().min(6).max(6),
    token: z.jwt({ alg: "HS256" })
  })
}

export type LoginConfirmDTO = z.infer<ReturnType<typeof loginConfirmSchema.body>>

export const rotateTokenSchema = {
  body: (lang: string) => z.object({
    refreshToken: z.jwt({ alg: "HS256" })
  })
}

export type RotateTokenDTO = z.infer<ReturnType<typeof rotateTokenSchema.body>>

export const forgetPasswordSchema = {
  body: (lang: string) => z.object({
    email: z.email()
  })
}

export type ForgetPasswordDTO = z.infer<ReturnType<typeof forgetPasswordSchema.body>>

export const confirmforgetPasswordSchema = {
  body: (lang: string) => z.object({
    email: z.email(),
    otp: z.number().min(6).max(6),
    token: z.jwt({ alg: "HS256" })
  })
}

export type ConfirmResetPassword = z.infer<ReturnType<typeof confirmforgetPasswordSchema.body>>

export const newPasswordSchema = {
  body: (lang: string) => z.object({
    email: z.email(),
    newPassword: z.string().min(6),
    confirmPassword: z.string(),
    token: z.jwt({ alg: "HS256" })
  }).refine((data) => {
    return data.newPassword !== data.confirmPassword
  }, {
    message: getErrorMessage("confirmPassword", lang),
    path: ["confirmPassword"]
  })
}

export type NewPasswordDTO = z.infer<ReturnType<typeof newPasswordSchema.body>>

export const resetPasswordSchema = {
  body: (lang: string) => z.object({
    oldPassword: z.string(),
    newPassword: z.string(),
    confirmNewPassword: z.string(),
  }).refine((data) => {
    return data.newPassword !== data.confirmNewPassword
  }, {
    message: getErrorMessage("confirmPassword", lang),
    path: ["confirmNewPassword"]
  })
}

export type ResetPasswordDTO = z.infer<ReturnType<typeof resetPasswordSchema.body>>


export const twoStepVerificationSchema = {
  headers: (lang: string) => z.object({
    authorization: z.jwt({ alg: "HS256" })
  })
}


export const twoStepVerificationConfirmSchema = {
  headers: (lang: string) => z.object({
    authorization: z.jwt({ alg: "HS256" })
  }),
  body: (lang: string) => z.object({
    otp: z.number().min(6).max(6),
    token: z.jwt({ alg: "HS256" })
  })
}

export type TwoStepVerificationConfirmDTO = z.infer<ReturnType<typeof twoStepVerificationConfirmSchema.body>>