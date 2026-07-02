import { Router } from "express";
import { checkSchema, validationResult } from "express-validator";
import { userAddValidation } from "../model/validation/userValidation.js";
import { addUser, userDelete, userList, userUpdate, viewUser } from "../controller/user.controller.js";
const userRoute = Router();
userRoute.get("/api/users", userList);
userRoute.post("/api/users/", addUser);
userRoute.get("/api/users/:id",viewUser)
userRoute.delete("/api/users/:id",userDelete)
userRoute.put("/api/users/:id", userUpdate)
export default userRoute;
