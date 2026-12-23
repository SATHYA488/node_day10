import bcrypt from "bcrypt"
import userschema from "../models/usernodels.js"


export const registerdata = async(req,res)=>{


    try {
        const {username,useremail,userpassword}= req.body

        const hashedpassword = await bcrypt.hash(userpassword,10)
         
            const createdate = await userschema.create({username,useremail,userpassword:hashedpassword})

            res.status(201).json({msg:"register successfuly"})
    } catch (error) {
        console.log(error.message);
        res.status(404).json({msg:"data not found"})
        
    }
}


export const logindata = async (req,res)=>{


    try {
        const {useremail,userpassword}= req.body

        const checkemail = await userschema.findOne({useremail})

        if (!checkemail) {
            res.status(404).json({msg:"email not found"})
            return
        }

        const checkpassword = await bcrypt.compare(userpassword,checkemail.userpassword)

        if (!checkpassword) {
            res.status(201).json({msg:"password not found"})
            return
        }

        res.status(200).json({msg:"login successfully"})
     


    } catch (error) {
        console.log(error.message);
        
    }
}

export const updatedata = async(req,res)=>{


    try {
           
        const {userid} =req.params
       const {username,useremail,userpassword}= req.body ?? {}

        const hashedpassword = await bcrypt.hash(userpassword,10)

        const updatedatas = await userschema.findByIdAndUpdate(userid,{username,useremail,userpassword:hashedpassword},{returnDocument:"after"})

      res.status(200).json({msg:"updates success"})


    } catch (error) {
        console.log(error);
        
    }
}