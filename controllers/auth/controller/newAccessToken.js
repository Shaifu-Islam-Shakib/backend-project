import * as authService from '../../../lib/auth/authService.js';

const newAccessToken = async (req, res, next) => {
  console.log(req.cookies?.refreshToken )
  console.log(req.headers.cookie )
  
  try {
    const token = req.cookies?.refreshToken || req.body.refreshToken;
    const accessToken = await authService.newAccessTokenGenerator(token);
    const response = {
      code: 200,
      mesaage: 'generate refresh token successfully',
      data: {
        accessToken
      },
      links: {
        self: '/auth/login'
      }
    };
    res.status(200).cookie('accessToken', accessToken, {
      signed: true,
      httpOnly: true,
      secure: true,
      maxAge: Date.now() + (2 * 60 * 60 * 1000)
    }).json(response);
  } catch (e) {
    next(e);
  }
};
export { newAccessToken };
