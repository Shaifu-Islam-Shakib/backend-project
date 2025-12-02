/**
 * async complete howar por akta promise return kore
 */

//require('dotenv').config({path:'./env'})
import http from 'http'
import dotenv from "dotenv";
dotenv.config({path:"./env"});
import connectDB from "../db/index.js";
import redisConfigure from '../db/redis.js';
import app from '../src/app.js';
/*(async () => {
  try {
    await mongoose.connect(`{process.env.MONGODB_URI}`);
    app.on("error", (error) =>{
      console.log(error.message);
      throw error;
    });
    app.listen(process.env.PORT, () => {
      console.log('Sever started!!')
    })
    console.log(process.env.PORT)
  } catch (e) {
    console.error(e)
  }
})();
*/
let redis;
const server = http.createServer(app);
connectDB().then(() => {
  server.listen( process.env.PORT ,() => {
    //redis = redisConfigure();
    console.log('server is listening at',process.env.PORT);});
}).catch((e) => {
  console.log('resolved failed');
  console.log(e.mesaage);
});

  

// app.listen(process.env.PORT || 8000,() => {
//     console.log('server is listening at',process.env.PORT)
//   })

export {redis};