import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./database/db.config.js"
import authrouter from "./routes/user.router.js"
import urlrouter from "./routes/url.router.js"
dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())
app.use("/api",authrouter)
app.use("/api",urlrouter)
console.log("AUTH ROUTER MOUNTED");
await connectDB()
const PORT=process.env.PORT
app.get("/test", (req, res) => {
  res.send("INDEX FILE WORKING");
});
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})

export default app