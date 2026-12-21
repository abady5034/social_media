import type { NextFunction, Response } from "express";
import { ForbiddenException } from "../index";
import { IRequest } from "../index";

export const authorization = ({ roles }: { roles: string[] }) => {
  return async (req: IRequest, res: Response, next: NextFunction) => {
    if (req.user.role && !roles.includes(req.user.role))
      throw new ForbiddenException({ message: "Not allowed" });
    next();
  };
};
