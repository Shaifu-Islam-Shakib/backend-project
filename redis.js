import Redis from 'ioredis';
const redis = new Redis()
async function redisdata (){
 //await redis.expire('msg:1',5) //setting expire time for this key
 // await redis.set('msg:1','Hello from node js');
 //db/ const data = await redis.get('name');
 // const data1 = await redis.get('msg:1');
 //const data = await redis.lmove('bike:repairs','bike:finished','left','left');
 
 //const expiee= await redis.hexpire('bike',5,'name','version')
 //await redis.hincrby('bike','price',5000)
 await redis.del('bike')
 const data = await redis.hgetall('bike')
 
  console.log(data);
  
}
//redisdata();
