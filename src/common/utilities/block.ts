import { env } from "../../config/env.service";
import { BadRequestException } from "../exception/application.exception";
import { redis } from "../index";

export const blockUser = async (userId: string) => {
    let tries = await redis.get({ key: redis.getUserTriesKey(userId) })
    if (tries && Number(tries) >= env.maxTries) {
        const ttl = await redis.ttl({ key: redis.getUserTriesKey(userId) });
        throw new BadRequestException({
            message: `Try again after ${Math.ceil(ttl / 60)} minutes`
        });
    }
}

export const triesKey = async (userId: string) => {
    if (!await redis.exists({ key: redis.getUserTriesKey(userId) })) {
        redis.set({ key: redis.getUserTriesKey(userId), value: 1, ttl: 5 * 60 })
    }
    redis.incr({ key: redis.getUserTriesKey(userId) })
}