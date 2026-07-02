import { Router } from "express";
import { moviesSample } from "../utils/moviesSampleData.js";
import { addMove, findMove, movieList } from "../controller/moves.controller.js";
import { MovieListMiddleware } from "../../middlware.js";

const moviesRouter = Router();
moviesRouter.get("/movies", MovieListMiddleware, movieList);
moviesRouter.get("/movies/:id", findMove);
moviesRouter.post("/movies",addMove)

export default moviesRouter;


// moviesRouter.get("/queryParam",(request,response)=>{
//   const {type, rate} = request.query;

//   console.log(`The movie type is ${type} -  & has rate ${rate}`)
// })