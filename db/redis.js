import Redis from 'ioredis';
const redisConfigure = () =>{
  const redis = new Redis({
host: 'redis-11864.crce179.ap-south-1-1.ec2.redns.redis-cloud.com',
    port: 11864,
    password:'rOl510TcsiQj6swrddGmgsXBqAWafma3'
});
redis.on('connect',() =>{
  console.log('redis connected');
});
return redis;
};

export default redisConfigure;