import mongoose from "mongoose"
const MONGO_URI = "mongodb://127.0.0.1:27017/student-notes";

export async function connectDB(){
    try{
        if(mongoose.connection.readyState >= 1){
            return;
        }
        await mongoose.connect(MONGO_URI);
        console.log("Connected to MongoDB");
    }
    catch(error){
        console.log(error);
        throw new Error("Failed to connect to MongoDB");
    }
}