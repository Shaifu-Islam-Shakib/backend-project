import * as movieService from '../../../lib/movie/movieService.js';
/* Update movie with put */
const updateFullMovie = async(req, res, next) => {
  try {
    const id = req.params.id;
  const {code,movie} = await movieService.updateFullMovie(id,{...req.body,author:req.user});
  const response = {
    code:code,
    message:code ===200?'Updated Movie successfully':'Created Movie successfully',
    data:movie,
    links:`/movies/${movie._id}`
  };
  res.status(code).json(response);
  } catch (e) {
    next(e);
  }
};
/* Update movie with patch */
const updatePartialMovie = async (req, res, next) => {
  const id = req.params.id;
  //const movie = await movieService.
  };
export {
  updateFullMovie,
  updatePartialMovie
};