import * as movieService from '../../../lib/movie/movieService.js';
//import { deleteCache } from '../../../lib/redis/deleteCache.js';
const createMovie = async (req, res, next) => {

  const title = req.body.title;
  const description = req.body.description;
  const duration = req.body.duration;
  const director = req.body.director;
  const genres = req.body.genres ;
  const actors = req.body.actors;

  const author = req.user;
  const movie = await movieService.createMovie({ title, description, duration, director, genres, actors, author });
  
  res.status(201).json(movie);
  //deleteCache({keys:'movies',pattern:'movies:page*'});

};
export { createMovie };