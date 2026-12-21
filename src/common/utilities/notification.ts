import { App, cert, initializeApp } from "firebase-admin";
import { getMessaging } from "firebase-admin/messaging";
import { readFileSync } from "fs";
import { resolve } from "path";
import { redis, RedisService } from "./../index";

export class NotficationService {
    private redisService: RedisService;
    private client: App;
    constructor() {
        this.redisService = redis;
        this.client = initializeApp({
            credential: cert(
                JSON.parse(
                    readFileSync(
                        resolve("./src/config/route-c48-firebase-adminsdk-fbsvc55a9283032.json")
                    ) as unknown as string
                )),
        });
    }

    async sendNotfication({
        token,
        notification,
    }: {
        token: string;
        notification: { title: string; body: string; imageUrl?: string };
    }) {
        return await getMessaging(this.client).send({
            token,
            notification,
        });

    }
    async sendNotfications({
        tokens,
        notification, }: {
            tokens: string[];
            notification: { title: string; body: string; imageUrl?: string };
        }) {
        return await Promise.allSettled(
            tokens.map((token) => this.sendNotfication({ token, notification }))
        );
    }

    async addFCM(userId: string, FCMToken: string) {
        return await this.redisService.sAdd({ key: this.redisService.getFCMKey(userId), members: [FCMToken] });
    }
    async removeFCM(userId: string, FCMToken: string) {
        return await this.redisService.sRem({ key: this.redisService.getFCMKey(userId), members: [FCMToken] });
    }
    async getFCMs(userId: string) {
        return await this.redisService.sMembers({ key: this.redisService.getFCMKey(userId) });
    }
    async hasFCMs(userId: string) {
        return await this.redisService.sCard({ key: this.redisService.getFCMKey(userId) });
    }
    async removeFCMUser(userId: string) {
        return await this.redisService.del({ key: this.redisService.getFCMKey(userId) });
    }

}
export const notficationService = new NotficationService();