import express from "express";
import dotenv from "dotenv";
import { body, query, validationResult } from "express-validator";

dotenv.config({ path: "./.env" });

const PORT = process.env.PORT || 5000;
import route from "./router/index.js";
import { loginCheckMiddleWare } from "../middlware.js";
import mongoose from "mongoose";
import { dbConnection } from "./utils/dbconnection.js";


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
dbConnection();

// app.use(loginCheckMiddleWare);
app.use(route);
app.listen(PORT, () => {
  console.log(`The server run at port ${PORT}`);
});
