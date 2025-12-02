import mongoose from "mongoose";

async function connectDB() {
  try {
    const connectionInstance = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('database connected');
   // console.log('connected', connectionInstance.connection.host)
  } catch (e) {
    console.log("Data connection failed", e);
    process.exit(1);
  }
}

function connectDataBase() {
  mongoose.connect('mongodb+srv://Shakib:shakib5107@shakib.lujxw.mongodb.net/?retryWrites=true&w=majority&appName=Shakib').then(() => {
  console.log('connected');
}).catch((err) => {
  console.log(err.message);
});
}
export default connectDB;