import { redis } from '../src/index.js';

const redisCacheData = () => async (req, res, next) => {
  
  const page = req.query.page * 1 || 1;
  const limit = req.query.limit || 10;
  const sortType = req.query.sortType || 'dsc';
  const sortBy = req.query.sortBy || 'updatedAt';
  const search = req.query.search || '';
  
  let key = `movies:page=${page}&limit=${limit}&sortType=${sortType}&sortBy=${sortBy}${search ? `&search=${search}` : ''}`;
  
  if (req.params.id) {
    key = `movies:${req.params.id}${req.query.expand?`?expand=${req.query.expand}`:''}`;
  }
  
 // await redis.del(key)
  
  let data = await redis.get(key);

  data = JSON.parse(data);

  if (data) {
  console.log('cahche hit');
    return res.json(data);
  }
  next();
};
//export { redisCacheData };