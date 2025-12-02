import { redis } from '../../src/index.js';
const deleteCacheByPattern = (pattern) => {
  redis.scanStream({
    match: pattern,
    count: 1000
  }).on('data', (keys) => {
    if (keys.length > 0) {
      redis.del(...keys);
    }
  });
};
const deleteCache = async ({ keys, pattern }) => {
  try {
    
    if (pattern) {
      deleteCacheByPattern(pattern);
    }
    if (keys) {
      
    let done = await redis.del(keys);
    console.log('done: ',done)
    }
  } catch (e) {
    console.log(e.message);
  }
};
//export {deleteCache};