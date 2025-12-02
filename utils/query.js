import * as utils from '../utils/index.js';
const getPagination = ({ page = 1, limit = 10, totalItems = 0 }) => {
  const totalPage = Math.ceil(totalItems / limit);
  
  const pagination = {
    page,
    limit,
    totalItems,
    totalPage
  };
  if (page < totalPage) pagination.next = page + 1;
  if (page > 1) pagination.prev = page - 1;
  return pagination;
};
const getHateOASForAllItems = ({ url = '/', path = '', hasNext = false, hasPrev = false, page = 1, query = {} }) => {
  const links = {
    self: url,
  };
  
  if (hasPrev) {
    const queryStr = utils.generateQueryStr({ ...query, page: page - 1 });
    links.prev = `${path}?${queryStr}`;
  }
  if (hasNext) {
    const queryStr = utils.generateQueryStr({ ...query, page: page + 1 });
    
    
    links.next = `${path}?${queryStr}`;
  }
  return links;
};
const getTransformedItems = ({ items = [], selections = [], path = '' }) => {
  
  if (!Array.isArray(items) || !Array.isArray(selections)) {
    throw utils.badRequestError();
  }
  if (selections.length === 0) {
    return items.map(item => ({ ...item, links: `${path}/${item._id}` }));
  }
  
  return items.map(item => {
    
    const result = {};
    
    selections.forEach(key => {
      if (!Object.keys(item).includes(key)) {
        
        throw utils.badRequestError('invalid property');}
      result[key] = item[key];
    });
    result.links= `${path}/${item._id}`;
    
    return result;
  });
};
export {
  getPagination,
  getHateOASForAllItems,
  getTransformedItems
};