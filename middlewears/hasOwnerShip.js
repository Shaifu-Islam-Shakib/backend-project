import * as movieService from '../lib/movie/movieService.js';
import * as utils from '../utils/index.js';
const hasOwnership =  (model) => async (req,res,next) =>{
  let isOwner;
  if (model === 'Movie') {
    isOwner = await movieService.checkOwnerShip({resourceId:req.params.id, authorId:req.user._id});
  }
  if (isOwner) {
    return next();
  }
  return next(utils.authorizeError());
};
export {hasOwnership};