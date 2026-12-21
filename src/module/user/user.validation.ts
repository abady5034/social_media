import z from "zod";
import { PrivacyAccountEnum } from "../../common/index";

export const getProfileSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    })
}

export const searchSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    query: (lang: string) => z.object({
        name: z.string(),
        limit: z.number().optional()
    })
}

export type SearchDTO = z.infer<ReturnType<typeof searchSchema.query>>

export const getUserSchema = {
    params: (lang: string) => z.object({
        id: z.string(),
    })
}

export type GetUserDTO = z.infer<ReturnType<typeof getUserSchema.params>>

export const updateUserSchema = {
    body: (lang: string) => z.object({
        name: z.string().optional(),
        age: z.number().optional(),
        phoneNumber: z.string().optional(),
        bio: z.string().optional(),
    })
}

export type UpdateUserDTO = z.infer<ReturnType<typeof updateUserSchema.body>>

export const priacyControlSchema = {
    params: (lang: string) => z.object({
        priacyControl: z.enum(PrivacyAccountEnum)

    })
}
