import jwt from 'jsonwebtoken';
import * as utils from '../../utils/index.js';
const generateAccessToken = ({payload,algorithm = 'HS256',secret = process.env.ACCESS_TOKEN_SECRET}) =>{
  return jwt.sign(payload,secret,{
    algorithm,
    expiresIn:process.env.ACCESS_TOKEN_EXPIRY
  });
};
const generateRefreshToken = ({payload:{id,email},secret=process.env.REFRESH_TOKEN_SECRET,algorithm ='HS256'}) =>{
  
  return jwt.sign({id,email},secret,{
    algorithm,
    expiresIn:process.env.REFRESH_TOKEN_EXPIRY
  });
};
const generateToken=  ({payload}) =>{
 // const {phone,email,name,id} = payload;
// const  accessTokenPayload = {phone,email,name};
  //const refreshTokenPayload = {id,email};
  
  const accessToken = generateAccessToken({payload});
  const refreshToken = generateRefreshToken({payload});
  
  return {accessToken,refreshToken};
};
const decodeToken = ({token,algorithm='HS256'}) =>{
  try {
    return jwt.decode(token,{
    algorithm:[algorithm]
  });
  } catch (e) {
    console.log(e.message);
  }
};
const verifyToken = ({token,algorithm='HS256',secret=process.env.ACCESS_TOKEN_SECRET}) =>{
  try {
    return jwt.verify(token,secret,{algorithm:[algorithm]});
  } catch (e) {
    
    throw utils.authenticateError(e.message)
  }
};
export {
  generateToken,
  generateAccessToken,
  generateRefreshToken,
  decodeToken,
  verifyToken
};