import { Movie } from '../../models/movie.model.js';
import * as utils from '../../utils/index.js';
import * as movieService from '../../lib/movie/movieService.js';
/* Update movie with put */
const updateFullMovie =async (id, { title,description,actors,genres,duration,director,author }) => { 
  if(!id) throw utils.badRequestError('Id is required');
  const movie = await Movie.findById(id);
  if (!movie){
    const movie = await movieService.createMovie({title,
    description,
    duration,
    director,
    genres,
    author:author._id,
    actors});
    return {movie,code:201};
  }
  const payload ={
    title,
    description,
    actors,
    genres,
    director,
    author:author._id
  };
  movie.overwrite(payload);
  await movie.save();
  return {movie:movie._doc,code:200};
};


/* Update movie with patch */
const updatePartialMovie = async (id, { description,director,actors,genres }) => {
  if (!id) throw utils.badRequestError('Id was not given');
  const movie = await Movie.findById(id);
  if (!movie) throw utils.notFoundError('Moviw was not found');
  const payload = {
    description,director,actors,genres
  };
  const restictedFields = ['title','_id','duration','author'];
  restictedFields.forEach(field =>{
    if (Object.keys(payload).includes(field)){
      throw utils.badRequestError(`${field} can not be changed`);
    }
  });
  
  Object.keys(payload).forEach(key =>{
    
    movie[key] = payload[key] ?? movie[key];
  });
};
export {
  updateFullMovie,
  updatePartialMovie
};