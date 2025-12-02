import * as utils from '../../utils/index.js';
import {findUserByEmail} from '../user/userService.js';
const logout = async (email) => {
try {
  const user = await findUserByEmail(email);
  user.refreshToken = undefined;
  await user.save({validateBeforeSave:false});
  return ;
} catch (e) {
  
  throw utils.serverError();
}
};
export {logout};