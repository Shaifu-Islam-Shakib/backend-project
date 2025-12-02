import * as authService from '../../../lib/auth/authService.js';
const register = async (req, res, next) => {

  // extract information from request
  const { name, email, phone, password, confirmPassword, cover } = req.body;
  //processing the information
  const { accessToken, refreshToken } = await authService.register({
    name,
    email,
    phone,
    password,
    confirmPassword,
    cover,
    status: 'approved'
  });

  const response = {
    code: 201,
    message: 'User created Successfully',
    data: {
      accessToken
    },
    links: {
      login: '/auth/login'
    }
  };
  const option = {
    httpOnly: true,
    secure: true,
    signed: true,
    
  };

   // res.setHeader('Set-Cookie', [`accessToken=${accessToken};Max-Age=${Date.now()+ 2*60*60*1000}`,`refreshToken=${refreshToken};Max-Age=${Date.now()+(4*60*60*1000)}`]).status(201)
//      .json(response);

console.log(req.cookies)
console.log(req.headers.
cookie)

 res.status(201)
  .cookie('refreshToken', refreshToken,option).json(response);
};
export { register };

