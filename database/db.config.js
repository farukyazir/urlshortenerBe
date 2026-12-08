import mongoose from "mongoose"
import dotenv from "dotenv"
 dotenv.config()


 const connectDB= async ()=>{
     const connection = await mongoose.connect(process.env.mongoDb_URL)
     console.log("mongoDb connected")
     return connection;
 }

 export default connectDB
