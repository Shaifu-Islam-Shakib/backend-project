import * as utils from '../../utils/index.js';
import { Movie } from '../../models/movie.model.js';
//import { deleteCache } from '../redis/deleteCache.js';
const deleteMovie = async (id) => {
  if (!id) throw utils.badRequestError("Id us required");
  const movie = Movie.findById(id);
  await Movie.findByIdAndDelete(id);
  if (!movie) throw utils.notFoundError('Movie was not found');
  
  
  return;

};
export { deleteMovie };