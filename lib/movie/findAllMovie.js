import {Movie} from '../../models/movie.model.js';
const findAllMovie = async ({page,limit,sortBy,sortType,search}) =>{
  const sortStr = `${sortType === 'dsc'?'-':''}${sortType}`;
  
  const movies = await Movie.find({title:{$regex:search,$options:'i'}}).populate({path:'author',select:'name email _id'}).sort(sortStr).skip(page*limit -limit).limit(limit);
  return movies.map(movie => movie._doc);
};
const totalMovie = async ({search}) =>{
  const movies = await Movie.find({title:{$regex:search,$options:'i'}});
  return movies.length;
};
export {findAllMovie,totalMovie};