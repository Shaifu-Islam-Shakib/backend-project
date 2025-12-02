import * as movieService from '../../../lib/movie/movieService.js';
import { redis } from '../../../src/index.js';
const findSingleMovie = async (req, res, next) => {
  const id = req.params.id;
  const expand = req.query.expand || '';

  const movie = await movieService.findSingleMovie({ id, expand });

  const response = {
    code: 200,
    data: movie,
    links: {
      self: `movie/${movie._id}`,
      author: `movie/${movie._id}/author`,
      review: `movie/${movie._id}/review`,
    }
  };
  const key = `movies:${req.params.id}${req.query.expand ? `?expand=${req.query.expand}` : ''}`;

  //await redis.setex(key, 360, JSON.stringify(response));
  res.status(200).json(response);

};
export { findSingleMovie };