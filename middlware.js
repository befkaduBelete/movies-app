export const  loginCheckMiddleWare  = (request,response,next)=>{
  console.log("This is the middleware 1")
  // console.log(`Our method id ${request.method} - and The URL is ${request.url}`);

  next();
}

export const MovieListMiddleware  = (request,response,next) =>{

    console.log("This is middleware at list of movies ");
    next();
}