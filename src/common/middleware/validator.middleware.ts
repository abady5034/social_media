import type { NextFunction, Request, Response } from "express";
import { BadRequestException } from "../index.js";
import type { ZodError, ZodType } from "zod";
/*

interface Ix {
  name:string ,
  age:number
}

let y = keyof Ix
y ==> leha a7tmal enha tb2a name aw age

*/

type ValidationKey = keyof Request; //body , params , query , headers
type ValidationSchema = Partial<
  Record<ValidationKey, (lang: string) => ZodType>
>; // gz2 mn el request w zod type

//Zod Type ===> method bta3t el zod
/**
 * schema :{
 *  body: z.object({
 *    name:z.string()
 *  }),
 *  params:z.object({
 *    id:z.string()
 *  })
 * }
 */

export const validation = ({ schema }: { schema: ValidationSchema }) => {
  return (req: Request, res: Response, next: NextFunction) => {
    let lang = req.headers["accept-language"] as string;
    let validationError: { key: ValidationKey; issue: ZodError["issues"] }[] =
      [];
    for (let key of Object.keys(schema) as ValidationKey[]) {
      let currentSchema = schema[key];
      if (!currentSchema) continue;
      let value = currentSchema(lang).safeParse(req[key]);
      if (!value.success)
        validationError.push({ key, issue: value.error.issues });
    }
    if (validationError.length > 0)
      throw new BadRequestException({
        message: "Invalid Data",
        cause: validationError,
      });
    next();
  };
};

/*

let x :Ix ={
  name:"Omar" ,
  age:18
}


Object.keys(x) ==> [name , age] */
