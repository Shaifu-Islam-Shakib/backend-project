import * as movieService from '../../../lib/movie/movieService.js';
//import {deleteCache} from '../../../lib/redis/deleteCache.js';
const deleteMovie = async (req,res,next) => {
  const id = req.params.id;
  const movie = await movieService.deleteMovie(id);
  const response = {
    code:204,
    message:'Movies deleted successfully'
  };
  const key = `movies:${req.params.id}${req.query.expand ? `?expand=${req.query.expand}` : ''}`;

//  deleteCache({keys:key,pattern:'movies:page*'});
  res.status(204).json(response);
  
};
export {deleteMovie};
