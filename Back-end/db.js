import mongoose from "mongoose";


export default async function dbConnect(){
    try{
        const db_url = process.env.MONGO_URI || "mongodb://localhost:27017/fullstackexam";
        console.log("Connecting to database...")
        await mongoose.connect(db_url);
        console.log("Connected to Database!");
    } catch (err) {
        console.log("Failed to connect to database: ", err);
        process.exit(1);
    }
}