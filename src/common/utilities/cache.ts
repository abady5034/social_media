import { createClient, RedisClientType } from "redis";
import { env } from "../../config/env.service.js";

export class RedisService {
  private client: RedisClientType;
  constructor() {
    const url: string = env.redisUrl;
    this.client = createClient({ url });
    this.handelError();
  }

  connect() {
    this.client.connect();
    console.log("Redis Connected");
  }

  handelError() {
    this.client.on("error", (err) => console.log("Redis Error", err));
  }

  set = async ({
    key,
    value,
    ttl = undefined,
  }: {
    key: string;
    value: unknown;
    ttl?: number | undefined;
  }) => {
    if (typeof value !== "string") {
      value = JSON.stringify(value);
    }
    await this.client.set(key, value as string, { EX: ttl as number });
  };

  get = async ({ key }: { key: string }) => {
    let data = (await this.client.get(key)) as string;
    try {
      data = JSON.parse(data);
    } catch {
      data = data;
    }
    return data;
  };

  // Add members to a Set
  async sAdd({ key, members }: { key: string, members: (string | number)[] }) {
    return await this.client.sAdd(key, members.map(String));
  }

  // Remove members from a Set
  async sRem({ key, members }: { key: string, members: (string | number)[] }) {
    return await this.client.sRem(key, members.map(String));
  }

  // Get all members of a Set
  async sMembers({ key }: { key: string }): Promise<string[]> {
    return await this.client.sMembers(key);
  }

  // Get the number of members in a Set
  async sCard({ key }: { key: string }): Promise<number> {
    return await this.client.sCard(key);
  }

  del = async ({ key }: { key: string }) => await this.client.del(key);
  exists = async ({ key }: { key: string }) => await this.client.exists(key);
  ttl = async ({ key }: { key: string }) => await this.client.ttl(key);
  incr = async ({ key }: { key: string }) => await this.client.incr(key);
  prefix = async ({ prefix }: { prefix: string }) =>
    await this.client.keys(`${prefix}*`);

  getUserKey = (userId: string) => `user::${userId.toString()}`;
  getUserOTPKey = (userId: string) => `OTP::${this.getUserKey(userId)}`;
  getUserTriesKey = (userId: string) => `Bloked::${this.getUserKey(userId)}`;
  getUserResetKey = (userId: string) =>
    `Reset Password::${this.getUserKey(userId)}`;
  getNewTokenKey = (userId: string) => `Token::user::${userId.toString()}`
  getRevokeKey = (userId: string, jti: string) => `revokeToken::${userId}::${jti}`
  getFCMKey = (userId: string) => `user:FCM:${userId}`
}
export let redis = new RedisService();
