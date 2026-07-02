import express from "express";
import dotenv from "dotenv";
import { body, query, validationResult } from "express-validator";

import session from "express-session";

dotenv.config({ path: "./.env" });
import cookieParser from "cookie-parser";

const PORT = process.env.PORT || 5000;
import route from "./router/index.js";
import { loginCheckMiddleWare } from "../middlware.js";
import mongoose from "mongoose";
import { dbConnection } from "./utils/dbconnection.js";
import { User } from "./model/schema/user.mjs";

const app = express();
app.use(
  session({
    secret: "QYAS PROJECT",
    saveUninitialized: false,
    resave: false,
    cookie: {
      maxAge: 60000,
    },
  }),
);
app.use(cookieParser("QIY"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
dbConnection();

app.get("/session", (request, response) => {
  console.log(request.session);
  console.log(request.sessionID);
  request.session.visited = true;
  response.status(201).send("HI");
});
app.get("/", (request, response) => {
  response.cookie("saron", "Great student", {
    maxAge: 60000,
  });
  response.status(201).send({ message: "Hi Saron" });
});

app.post("/api/auth/login", async (request, response) => {
  const {
    body: { username, password },
  } = request;
  const findUser = await User.findOne({ email: username });
  if (!findUser) {
    return response.status(401).send({ message: " Bad cridentials" });
  }
  if (findUser.password !== password) {
    return response.status(401).send({
      message: "Password incorrect !",
    });
  }
  request.session.user = findUser;
  response.status(200).send(findUser);
});
app.get("/api/auth/profile", (request, response) => {
  request.sessionStore.get(request.sessionID, (error, session) => {
    console.log(session);
  });

  return request.session.user
    ? response.status(200).send({ message: " You are Autorized " })
    : response.status(401).send({ message: " You are Not autorize  " });
});
// app.use(loginCheckMiddleWare);
app.use(route);
app.listen(PORT, () => {
  console.log(`The server run at port ${PORT}`);
});
