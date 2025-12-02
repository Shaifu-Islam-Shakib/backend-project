import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import multer from 'multer';

import movieRoute from '../routes/movieRoutes.js';
import reviewRoute from '../routes/reviewRoutes.js';
import authRoute from '../routes/authRoutes.js';

//import redis from '../db/redis.js';
// import {Movie} from '../models/movie.model.js'
// import {Review} from '../models/review.model.js'
const app = express();
app.use(cookieParser(process.env.COOKIE_SECRET));

app.use(cors({
  origin:process.env.CORS_ORIGIN,
  credentials:true
}));
app.use(express.json({limit:'16kb'}));
app.use(express.urlencoded({extended:true,limit:"16kb"}));
app.use(express.static('public'));
app.use(morgan('dev'));


// app.post('/review', async (req,res) =>{
//   const review1 = new Review({
//     rating:7,
//     review:'good movie'
//   })
//   const review2 = new Review({
//     rating:7,
//     review:'best movie'
//   })
//   await review1.save()
//   await review2.save()
//   const reviews = await Review.find()
//   console.log(reviews)
//   res.send("success")
// })
// 
/*Embeded document*/

// app.post('/movie', async (req,res) =>{
//   try {
//     const movie1 = new Movie({
//     name:'bijli',
//     review:['678dc6b345ac8ffc8e7a6317','678dc6b345ac8ffc8e7a6318']
//   })
//   
//  movie1.review =  await Promise.all(movie1.review.map(async (id) =>{
//     const review = await Review.findById(id)
//     return review
//   }))
//   movie1.save()
//   const movies= await Movie.find()
  
  // res.status(201).json(movies)
//   } catch (e) {
//     console.log(e)
//   }
// })

// app.post('/article/:movieId/reviews',async (req,res) =>{
//   const {movieId} = req.params;
//   const {rating,review} = req.body
//   const reviews = new Review({
//     rating,
//     review,
//     movie:movieId
//   })
//  await reviews.save()
//  console.log(reviews)
//  res.send('success')
// })
// 
// app.get('/article/:movieId/reviews',async (req,res) =>{
//   const {movieId} = req.params;
// const movie = await Movie.findById(movieId).populate({
//   path:'reviews',
//   select:'rating review createdAt updatedAt -movie'
// })
//  console.log(movie)
//  res.status(201).json(movie)
// })
// async function redisTest() {
//   const result = await redis.hset('bike:1',{
//     'name':'Royal Enfield',
//     'model':'HS001'
//   });
//   console.log(result);
// }
//redisTest()
app.use('/api/v1/auth',authRoute);
app.use('/api/v1/movies',movieRoute);
app.use('/api/v1/reviews',reviewRoute);
app.use((err,req,res,next) =>{
  if (err) {
    if(err instanceof multer.MulterError){
      res.status(500).send('There was an upload error ')
    } else {
      res.status(500).send(err.message)
    }
  }
})
export default  app;