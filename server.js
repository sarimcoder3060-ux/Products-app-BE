import dotenv from "dotenv";
dotenv.config();

import { app } from "./src/app.js";
import  connectDb from "./src/db/connectDb.js";



// connect database
await connectDb();


// export express app
export default app;