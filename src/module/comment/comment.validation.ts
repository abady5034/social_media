import z from "zod"

export const createCommentSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    body: (lang: string) => z.object({
        content: z.string().min(2).max(200),
        parentCommentId: z.string().optional()
    }),
    params: (lang: string) => z.object({
        postId: z.string()
    }),
}

export type CreateCommentBodyDTO = z.infer<ReturnType<typeof createCommentSchema.body>>
export type CreateCommentParamsDTO = z.infer<ReturnType<typeof createCommentSchema.params>>

export const getCommentSchema = {
    params: (lang: string) => z.object({
        commentId: z.string()
    }),
}

export type GetCommentDTO = z.infer<ReturnType<typeof getCommentSchema.params>>

export const getAllCommentSchema = {
    params: (lang: string) => z.object({
        postId: z.string()
    }),
}

export type GetAllCommentDTO = z.infer<ReturnType<typeof getAllCommentSchema.params>>

export const getReplySchema = {
    params: (lang: string) => z.object({
        commentId: z.string()
    }),
}

export type GetReplyDTO = z.infer<ReturnType<typeof getReplySchema.params>>

export const updateCommentSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    body: (lang: string) => z.object({
        title: z.string().min(5).max(15),
        body: z.string().min(5).max(150),
    }),
    params: (lang: string) => z.object({
        commentId: z.string()
    })
}

export type UpdateCommentParamsDTO = z.infer<ReturnType<typeof updateCommentSchema.params>>
export type UpdateCommentBodyDTO = z.infer<ReturnType<typeof updateCommentSchema.body>>

export const deleteCommentSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    params: (lang: string) => z.object({
        commentId: z.string()
    })
}

export type DeleteCommentParamsDTO = z.infer<ReturnType<typeof deleteCommentSchema.params>>