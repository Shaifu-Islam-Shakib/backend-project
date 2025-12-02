import * as utils from '../../utils/index.js';
import * as tokenService from '../../lib/token/tokenService.js';

import * as userService from '../../lib/user/userService.js';
const register = async ({
  name,
  email,
  phone,
  password,
  confirmPassword,
  cover = '',
  status = 'approved' }) => {
  if (!name || !email || !phone || !password || !confirmPassword) {
    throw utils.badRequestError();
  }
  const hasUser = await userService.userExist(email);
  
  if(hasUser) throw utils.badRequestError('User already exist');
  password =  await utils.generateHash(password);
  if (await utils.matchHash(confirmPassword,password)){
    confirmPassword = confirmPassword;
  }else{
    throw utils.badRequestError('Confirm password does not match');
  }
  
  const user = await userService.createUser({name,email,phone,password,confirmPassword,cover,status});
  const payload ={
    name:user.name,
    email:user.email,
    phone:user.phone
  };
  const accessToken = tokenService.generateAccessToken({payload});
  return {accessToken,refreshToken:user.refreshToken};
};
export { register };