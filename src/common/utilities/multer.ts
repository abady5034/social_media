import multer from "multer";
import path from "path"
import fs from "fs"
import { BadRequestException } from "../exception/application.exception";
import { MulterEnum } from "../index";
import { Request } from "express";

export const fileTypes = {
    image: ["image/png", "image/jpg", "image/jpeg", "image/webp"],
    pdf: ["application/pdf"],
    video: ["video/mp4",]
}

export const upload = ({ storageKey = MulterEnum.diskStorage, customPath = undefined }) => {
    const storage = storageKey == MulterEnum.memoryStorage ? multer.memoryStorage() : multer.diskStorage({
        destination: (req: Request, file, cb) => {
            let folderPath = path.resolve("./uploads")
            if (customPath) {
                folderPath = path.resolve(`./uploads/${customPath}`)
            }
            if (!fs.existsSync(folderPath)) {
                fs.mkdirSync(folderPath)
            }
            cb(null, "uploads")
        },
        filename: (req, file, cb) => {
            cb(null, `${Date.now()}-${file.originalname}`)
        }
    })

    const fileFilter = (req: Request, file: { mimetype: any; }, cb: (error: Error | null, acceptFile?: boolean) => void) => {
        if (!Object.values(fileTypes).some((types) => types.includes(file.mimetype))) {
            return cb(new BadRequestException({ message: "Wrong File Type" }))
        }

        cb(null, true)
    }

    return multer({
        storage,
        fileFilter
    })
}

