import { Router } from "express";

import moviesRouter from "./movies.router.js";
import userRoute from "./user.router.js";

const route  = Router();
route.use(userRoute)
route.use(moviesRouter)

export  default route;