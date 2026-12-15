import mongoose from "mongoose"
import dotenv from 'dotenv'

dotenv.config()

let isConnected = false;

const connectDb = async() => {
   try {

      if (isConnected) {
      console.log("DB already connected");
      return;
    }


    await mongoose.connect(process.env.MONGO_URI)

    console.log("db is connected");
    isConnected = true;
    

   } catch (error) {
    console.log(error);
    
   }
}

export default connectDb