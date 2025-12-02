import * as utils from '../utils/index.js';
const authorize = (roles = ['admin']) =>(req,res,next) =>{
  if (roles.includes(req.user.role)) {
    return next();
  }
  return next(utils.authorizeError());
};
export {authorize};