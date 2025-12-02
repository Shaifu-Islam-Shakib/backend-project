import * as authService from '../../../lib/auth/authService.js';
const logout =  async (req,res,next) =>{
  
  try {
    const user = await authService.logout(req.user.email);
    console.log(user)
    const response ={
      code :200,
      message: 'logout successsfull',
    };
    const option = {
    httpOnly: true,
    secure: true,
    signed: true,
  };
    res.status(200).clearCookie("refreshToken",option).json(response);
  } catch (e) {
    console.log(e.message)
    next(e);
  }
  
};
export {logout};