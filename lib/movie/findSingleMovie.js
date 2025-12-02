import * as utils from '../../utils/index.js';
import { Movie } from '../../models/movie.model.js';

const findSingleMovie = async ({ id, expand }) => {
  
  expand = expand.split(',').map(key => key.trim());
  if (!id) {
    throw utils.badRequestError();
  }
  const movie = await Movie.findById(id);
  if (!movie) throw utils.notFoundError('Movie was not Found');
  if (expand.includes('author')) {
    
    await movie.populate({
      path: 'author',
      select: ['name', 'email', '-_id']
    });
  }
  if (expand.includes('review')) {
    await movie.populate({
      path: 'review',
      //select: ['name', 'email','-_id']
    });
  }
return movie._doc;
};

export {findSingleMovie};