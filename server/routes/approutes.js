import express from "express"
import { logindata, registerdata, updatedata } from "../controller/appcontrol.js"

const approutes = express.Router()

//  http://localhost:5000/api/users/register
//  http://localhost:5000/api/users/login
//  http://localhost:5000/api/users/updates/

approutes.post("/register",registerdata)
approutes.post("/login",logindata)
approutes.put("/updates/:userid",updatedata)
export default approutes