import { IError, response } from "../index";
import type { Response, Request, NextFunction } from "express";

export const globalHandlingError = (
  err: IError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  response({
    res,
    status: err.status ?? 500,
    data: { message: err.message, stack: err.stack, extra: err.cause ?? null },
  });
};
