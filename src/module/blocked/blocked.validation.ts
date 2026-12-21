import z from "zod"

export const blockSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    params: (lang: string) => z.object({
        id: z.string().min(24).max(24),
    })
}

export type BlockParamsDTO = z.infer<ReturnType<typeof blockSchema.params>>
