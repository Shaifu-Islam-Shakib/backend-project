import { User } from '../../models/user.model.js';
import * as tokenService from '../../lib/token/tokenService.js';
const createUser = async ({ name,
  email,
  phone,
  password,
  confirmPassword,
  cover = '',
  status = 'approved' }) => {

  const user = new User({
    name,
    email,
    phone,
    password,
    confirmPassword,
    cover,
    status
  });
  const payload = {
    email: user.email,
    id: user._id.toString()
  };
  const  refreshToken  = tokenService.generateRefreshToken({ payload });
  user.refreshToken = refreshToken;
  await user.save();

  return user._doc;
};
export { createUser };