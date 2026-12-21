import { DeleteObjectCommand, GetObjectCommand, GetObjectCommandOutput, ObjectCannedACL, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { env } from "../../config/env.service";
import { MulterEnum } from "../Enum/multer.enum.js";
import { BadRequestException } from "../exception/application.exception";
import { createReadStream } from "node:fs";
import { UploadApproachEnum } from "../Enum/uploadApproach.enum.js";
import { Upload } from "@aws-sdk/lib-storage";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

type MulterFile = {
    originalname: string;
    buffer: Buffer;
    path: string;
    mimetype: string;
};

export class S3Service {
    private client: S3Client;
    constructor() {
        this.client = new S3Client({
            region: env.aws_region,
            credentials:
            {
                accessKeyId: env.aws_access_Key,
                secretAccessKey: env.aws_secret_access
            }
        });
    }

    async uploadAsset({ storageKey = MulterEnum.memoryStorage,
        Bucket = env.s3_bucket_name,
        path = 'general',
        file,
        ACL = ObjectCannedACL.private,
        ContentType
    }:
        {
            storageKey?: MulterEnum,
            Bucket?: string,
            path?: string,
            file: MulterFile,
            ACL?: ObjectCannedACL,
            ContentType?: string
        }) {
        const key = `socialMedia / ${path}/${Math.round(Math.random() * 1E9)}-${file.originalname}`;
        if (!key) throw new BadRequestException({ message: "Failed to generate unique key for uploaded file" });
        const command = new PutObjectCommand({
            Bucket,
            Key: key,
            ACL,
            Body: storageKey === MulterEnum.memoryStorage ? file.buffer : createReadStream(file.path),
            ContentType: file.mimetype || ContentType
        });
        await this.client.send(command);
        return key;
    }

    async uploadLargeAsset({
        storageKey = MulterEnum.diskStorage,
        Bucket = env.s3_bucket_name,
        path = 'general',
        file,
        ACL = ObjectCannedACL.private,
        ContentType,
        partSize = 5
    }: {
        storageKey?: MulterEnum,
        Bucket?: string,
        path?: string,
        file: MulterFile,
        ACL?: ObjectCannedACL,
        ContentType?: string,
        partSize?: number
    }) {
        const key = `socialMedia/${path}/${Math.round(Math.random() *
            1E9)}-${file.originalname}`;
        const uploadFile = new Upload({
            client: this.client,
            params: {
                Bucket,
                Key: key,
                ACL,
                Body: storageKey === MulterEnum.memoryStorage
                    ? file.buffer
                    : createReadStream(file.path),
                ContentType: file.mimetype || ContentType
            },
            partSize: partSize * 1024 * 1024
        });
        uploadFile.on("httpUploadProgress", (progress) => {
            const percent = ((progress.loaded as number) / (progress.total as number)) *
                100;
            console.log(`Upload progress: ${percent.toFixed(2)}%`);
        });
        return await uploadFile.done();
    }

    async uploadAssets({
        storageKey = MulterEnum.diskStorage,
        uploadApproach = UploadApproachEnum.Small,
        Bucket = env.aws_access_Key,
        path = "coverPics",
        files,
        ACL = ObjectCannedACL.private,
        contentType
    }: {
        storageKey?: MulterEnum
        uploadApproach?: UploadApproachEnum
        Bucket?: string,
        path?: string,
        files: MulterFile[],
        ACL?: ObjectCannedACL,
        contentType?: string
    }): Promise<string[]> {
        let urls: string[] = []
        if (uploadApproach == UploadApproachEnum.Large) {
            const data = await Promise.all(files.map(file => {
                return this.uploadLargeAsset({
                    storageKey,
                    Bucket,
                    path,
                    file,
                    ACL
                })
            }))
            data.map(item =>
                urls.push(item.Key as string)
            )
            return urls
        } else {
            const urls = await Promise.all(files.map(file => {
                return this.uploadAsset({
                    storageKey,
                    Bucket,
                    path,
                    file,
                    ACL
                })
            }))
            return urls
        }
    }

    async createPreSignedUrl({
        Bucket = env.aws_access_Key,
        path = "general",
        ContentType,
        Key,
        Expires = 60 * 2,
        Originalname
    }: {
        Bucket?: string,
        Key?: string,
        Expires?: number
        Originalname: string
        path?: string,
        ContentType: string
    }): Promise<string> {
        const key = `socialMedia/${path}/${Math.round(Math.random() *
            1e9)}-${Originalname}`
        const result = new PutObjectCommand({
            Bucket,
            Key: key,
            ContentType
        })
        const url = await getSignedUrl(this.client, result, {
            expiresIn: Expires
        })
        return url
    }

    async getAsset({
        Bucket = env.aws_access_Key,
        Key
    }: {
        Bucket?: string,
        Key: string
    }): Promise<GetObjectCommandOutput> {
        const file = await new GetObjectCommand({
            Bucket, Key
        })
        return await this.client.send(file)
    }

    async deleteAsset({
        Bucket = env.aws_access_Key,
        Key,
    }: {
        Bucket?: string,
        Key: string,
    }) {
        const result = await new DeleteObjectCommand({
            Bucket,
            Key
        })
        return this.client.send(result)
    }

}