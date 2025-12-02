const asyncHandler = (fun) => {
  (req,res,next) => {
    Promise.resolve(fun(req,res,next))
    .catch((err) => {next(err)})
  }
}
const requestHandler = (fun) => async (res,req,next) => {
  try {
   await fun(req,res,next)
  } catch (e) {
    res.status(err.code || 500).json({
      success:false,
      message:err.message
    })
  }
};