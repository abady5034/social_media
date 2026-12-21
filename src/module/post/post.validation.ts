import z from "zod";

export const createPostSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    body: (lang: string) => z.object({
        title: z.string().min(5).max(15),
        body: z.string().min(5).max(150),
        groupId: z.string().optional(),
        comment: z.boolean().optional().default(false)
    })
}

export type CreatePostDTO = z.infer<ReturnType<typeof createPostSchema.body>>

export const blockCommentSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    query: (lang: string) => z.object({
        postId: z.string(),
        comment: z.enum(["true", "false"]).optional().default("false")
    })
}

export type BlocCommentDTO = z.infer<ReturnType<typeof blockCommentSchema.query>>

export const mePostsSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    })
}

export const allUserPostSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    params: (lang: string) => z.object({
        userId: z.string()
    })
}

export type AllUserPostDTO = z.infer<ReturnType<typeof allUserPostSchema.params>>

export const getPostSchema = {
    params: (lang: string) => z.object({
        postId: z.string()
    })
}

export type GetPostDTO = z.infer<ReturnType<typeof getPostSchema.params>>

export const updatePostSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    body: (lang: string) => z.object({
        title: z.string().min(5).max(15),
        body: z.string().min(5).max(150),
    }),
    params: (lang: string) => z.object({
        postId: z.string()
    })
}

export type UpdatePostParamsDTO = z.infer<ReturnType<typeof updatePostSchema.params>>
export type UpdatePostBodyDTO = z.infer<ReturnType<typeof updatePostSchema.body>>

export const deletePostSchema = {
    headers: (lang: string) => z.object({
        authorization: z.jwt({ alg: "HS256" })
    }),
    params: (lang: string) => z.object({
        postId: z.string()
    })
}

export type DeletePostParamsDTO = z.infer<ReturnType<typeof deletePostSchema.params>>