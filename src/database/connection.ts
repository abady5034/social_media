import mongoose from "mongoose";
import { env } from "../config/env.service.js";

let uri = env.dbUrl;

export const dbConnection = async () => {
  mongoose
    .connect(uri)
    .then(() => console.log("Data Base Connected"))
    .catch((err) => console.log("Error Data Base", err));
};
