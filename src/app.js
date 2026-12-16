import express from 'express'
import dotenv from 'dotenv'
import { authRoute } from './routes/authRoute.js'
import connectDb from './db/connectDb.js'
import { usersRoute } from './routes/usersRoute.js'
import cors from 'cors'
import { productRoute } from './routes/productRoute.js'

dotenv.config()
export const app = express()

let port = process.env.PORT

app.use(express.json())

app.use(cors());

app.use("/",(req,res) => {
    res.send("Hello world")
})

app.use("/api/auth",authRoute)

app.use("/api/user",usersRoute)

app.use("/api/products",productRoute)

// app.listen(port, () => {
//     console.log("server is listening on port 5500");
//     connectDb()
// })

