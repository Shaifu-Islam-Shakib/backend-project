import * as utils from '../utils/index.js';
import * as tokenService from '../lib/token/tokenService.js';
import { findUserByEmail } from '../lib/user/userService.js';
const authenticate = async (req, res, next) => {
try {
  
  const token = req.cookies?.accessToken || req.header('authorization').replace('Bearer ', '');

  if (!token) throw utils.authenticateError('You are not logged in');
  const verifiedToken = tokenService.verifyToken({ token });
  
  const user = await findUserByEmail(verifiedToken.email);
  if (!user) throw utils.authenticateError('Token is not valid');
  if (user.status !== 'approved') { throw utils.authenticateError(`your account is ${user.status} state.You can not log in to the account`); }
  req.user = user;

  next();
} catch (e) {
 return next(e)
}

};
export { authenticate };