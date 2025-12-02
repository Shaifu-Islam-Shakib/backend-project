import * as utils from '../../utils/index.js';
import {Movie} from '../../models/movie.model.js';
const createMovie  = async ({title,description,duration,director,genres,actors,author}) =>{
  if (!title || !description ||!duration||!author) throw utils.badRequestError('Invalid parameter');
  const movie = new Movie({
    title,
    description,
    duration,
    director,
    genres,
    author:author._id,
    actors
  });
  await movie.save();
  return movie._doc;
};
export {createMovie};