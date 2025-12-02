import * as utils from '../../utils/index.js';
import * as tokenService from '../token/tokenService.js';
import { findUserByEmail } from '../user/userService.js';
const login = async ({ email, password }) => {
  if (!email || !password) {
    throw utils.badRequestError('provide email or password');
  }
  const user = await findUserByEmail(email);
  if (!user) throw utils.badRequestError('Invalid credentials');
  const matched = utils.matchHash(password, user._doc.password);
  if (!matched) throw utils.badRequestError('Invalid credentials');
const payload = {
  name:user.name,
  phone:user.phone,
  email:user.email,
  id:user._id.toString()
};
const {accessToken,refreshToken} = tokenService.generateToken({payload});
user.refreshToken= refreshToken;
await user.save({validateBeforeSave:false});
return {accessToken,refreshToken};
};
export { login };