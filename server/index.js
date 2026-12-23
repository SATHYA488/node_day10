import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import conndb from "./config/db.js"
import approutes from "./routes/approutes.js"

dotenv.config()
conndb()


const app =express()
app.use(cors())
app.use(express.json())

app.use("/api/users",approutes)

const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);
    
})

//  http://localhost:5000/api/users