import express from "express"
import connectDB from "./db.js"
import userRoutes from "./routes/userRouter.js"
const app = express()
const port = 3000
app.use(express.json())

connectDB();
app.use("/users",userRoutes)

app.listen(port)