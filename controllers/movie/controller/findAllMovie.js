import * as utils from '../../../utils/index.js';
import * as movieService from '../../../lib/movie/movieService.js';
import { redis } from '../../../src/index.js';

const findAllMovie = async (req, res, next) => {
  const page = req.query.page * 1 || 1;
  const limit = req.query.limit || 10;
  const sortType = req.query.sortType || 'dsc';
  const sortBy = req.query.sortBy || 'updatedAt';
  const search = req.query.search || '';
  const movies = await movieService.findAllMovie({ page, limit, sortBy, sortType, search });

  const totalItems = await movieService.totalMovie({ search });

  const pagination = utils.getPagination({ page, limit, totalItems });
  const links = utils.getHateOASForAllItems({ url: req.url, path: req.path, hasNext: !!pagination.next, hasPrev: !!pagination.prev, page, query: req.query });

  const data = utils.getTransformedItems({ items: movies, selections: ['title', 'description','_id'], path: req.path });

  const response = {
    code: 200,
    data,
    pagination,
    links
  };
  const key = `movies:page=${page}&limit=${limit}&sortType=${sortType}&sortBy=${sortBy}${search ? `&search=${search}` : ''}`;
//  const setData = await redis.setex(key, 69, JSON.stringify(response));
 // res.header('Cache-Control', 'public, max-age=604800' )
  res.status(200).json(response);
};
export { findAllMovie };