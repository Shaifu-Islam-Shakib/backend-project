import * as utils from '../../utils/index.js';
import {Movie} from '../../models/movie.model.js';
const checkOwnerShip = async ({resourceId,authorId}) => {
  
  if(!resourceId || !authorId) {
    throw utils.badRequestError();
  }
  const movie = await Movie.findById(resourceId);
  console.log(movie)
  if(movie._doc.author.toString() === authorId.toString()) return true;
  return false;
};
export{checkOwnerShip};