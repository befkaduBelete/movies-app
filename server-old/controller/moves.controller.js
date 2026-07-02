export const findMove  = (request, response) => {
  
  const  params = request.params
  console.log(params)
  const movieId = parseInt(request.params.id);

  const movie = moviesSample.find((movie) => movie.id === movieId);

  if (!movie) {
    return response.status(404).json({
      message: "Movie not found",
    });
  }

  return response.status(200).json({
    message: "Movie retrieved successfully!",
    data: movie,
  });
}

export const  movieList = (request, response) => {
  console.log(request.method);
  console.log(request.url);

  const moviesCount = moviesSample.length;

  return response.status(200).json({
    message: "Movies retrieved successfully!",
    count: moviesCount,
    sampleData: moviesSample,
  });
}

export const addMove =  (request, response)=>{
  console.log(request.body)
  return response.send(200)
}



