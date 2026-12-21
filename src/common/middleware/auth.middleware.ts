import jwt, { JwtPayload } from "jsonwebtoken";

import {
    BadRequestException,
    NotFoundException,
    UnAuthorizedException
} from "../exception/application.exception";
import { userModel } from "../../database/model/user.model";
import type { NextFunction, Response } from "express";
import { IRequest } from "../index";
import { env } from "../../config/env.service";


export const auth = async (
    req: IRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!req.headers.authorization) throw new BadRequestException({ message: "Token Not Found" })
        const token = req.headers.authorization;
        if (!token) throw new UnAuthorizedException({ message: "Auth Users Only" });
        const decoded = jwt.decode(token) as JwtPayload;
        if (!decoded) throw new UnAuthorizedException({ message: "Invalid Token" });
        const signature =
            decoded.aud === "admin"
                ? env.adminAccessSign
                : env.userAccessSign;

        const decodedData = jwt.verify(token, signature) as JwtPayload;
        if (!decodedData) throw new UnAuthorizedException({ message: "Invalid Token" });
        const data = await userModel.findById(decodedData.id);
        if (!data) throw new NotFoundException({ message: "Email not found" });
        req.user = data;
        next();
    } catch (error) {
        throw new BadRequestException({ message: "error" })
    }
};