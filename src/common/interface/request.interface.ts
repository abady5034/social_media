import type { Request } from "express";
import { IUser } from "./index";

export interface IRequest extends Request {
  user?: IUser;
}
