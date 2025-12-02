import * as authService from '../../../lib/auth/authService.js';
const login = async (req, res, next) => {
  //  res.cookie('refresh','refresh').cookie('access','access').send('success')
  //console.log(req.headers.cookie.split(';')[0].replace('accessToken=',''))

  const { accessToken, refreshToken } = await authService.login({ email: req.body.email, password: req.body.password });

  const response = {
    code: 201,
    message: 'Successfully logged in to the account',
    data: {
      accessToken
    },
    link: {
      self: '/auth/login'
    }
  };
  const option = {
    httpOnly: true,
    secure: true,
    signed: true,
    maxAge:4*60*60*1000
  };
  res.status(200)
    .cookie('refreshToken', refreshToken, option).json(response);

};
export { login };