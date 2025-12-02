import { User } from '../../models/user.model.js';
const findUserByEmail = async (email) => {
  const user = await User.findOne({ email });
  return user ? user : false;
};
const userExist = async (email) => { 
  const user =  await findUserByEmail(email);
  return user? true:false;
};
export {
  findUserByEmail,
  userExist
};