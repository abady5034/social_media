import type { Response } from "express";

export type ResponseType = {
  res: Response;
  status?: number;
  message?: string;
  data?: unknown;
};

/*
interface Ix{
name:string,
age?:number
}

let x:Ix={
name:"Omar"
}
*/