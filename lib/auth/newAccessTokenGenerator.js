import * as utils from '../../utils/index.js';
import * as tokenService from '../token/tokenService.js';
import {findUserByEmail} from '../user/userService.js';
const newAccessTokenGenerator = async(token) =>{
  if (!token) throw utils.badRequestError('token not found');
//  const decodedToken = tokenService.decodeToken({token});
  const varifiedToken = tokenService.verifyToken({token,secret:process.env.REFRESH_TOKEN_SECRET});
  if (!varifiedToken) throw utils.badRequestError('Invalid refreshToken');
  if (Date.now() < varifiedToken.exp) throw utils.authenticateError('Refresh token has expired.please log in');
  const user = await findUserByEmail(varifiedToken.email);
  console.log('database RefteshToken',user.refreshToken)
  console.log('token',token)
  if(!user) throw utils.authenticateError('invalid refresh token');
  console.log(token !== user?.refreshToken)
   if(token !== user?.refreshToken) throw utils.authenticateError('invalid credentials');
   const payload= {
    email:user.email,
    phone:user.phone,
    name:user.name
   };
   const accessToken = tokenService.generateAccessToken({payload});
   return accessToken;
};
export {newAccessTokenGenerator};