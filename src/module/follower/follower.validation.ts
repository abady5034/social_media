import z from "zod"

export const followSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    params: (lang: string) => z.object({
        id: z.string().min(24).max(24),
    })
}

export type FollowParamsDTO = z.infer<ReturnType<typeof followSchema.params>>

export const requestFollowSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    body: (lang: string) => z.object({
        request: z.enum(["accepted", "unaccepted"]),
        followerId: z.string().min(24).max(24)
    }),
    params: (lang: string) => z.object({
        requestId: z.string().min(24).max(24)
    }),
}

export type RequestFollowBodyDTO = z.infer<ReturnType<typeof requestFollowSchema.body>>
export type RequestFollowParamsDTO = z.infer<ReturnType<typeof requestFollowSchema.params>>