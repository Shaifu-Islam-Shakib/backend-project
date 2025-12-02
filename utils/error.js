const badRequestError = (msg = 'Bad Request') =>{
  const error = new Error(msg);
  error.status= 400;
  return error;
};
const authenticateError = (msg = 'Authentication failed') =>{
  const error = new Error(msg);
  error.status= 401;
  return error;
};
const authorizeError = (msg = 'Permission denied') =>{
  const error = new Error(msg);
  error.status= 403;
  return error;
};
const notFoundError = (msg = 'Resource not found') =>{
  const error = new Error(msg);
  error.status= 404;
  return error;
};
const serverError = (msg = 'Internal server error') =>{
  const error = new Error(msg);
  error.status= 500;
  return error;
};
export {
  badRequestError,
  authorizeError,
  authenticateError,
  serverError,
  notFoundError
};