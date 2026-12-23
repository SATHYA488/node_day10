import mongoose from "mongoose";

const conndb = async()=>{


    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)

        console.log(`running on ${conn.connection.host}`);
        
    } catch (error) {
        console.log(error.message);
        process.exit(1)
        
    }

}

export default conndb