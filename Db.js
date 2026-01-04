import mongoose from "mongoose";
const mongo_URL="mongodb+srv://Poojashree:puja8022@cluster0.fsf8geq.mongodb.net/"

const mongoConnection =()=>{
    try {
        const connection = mongoose.connect(mongo_URL)
        console.log("Database Connected")
    } catch (error) {
        // console.log("error in db")
        console.log(error)     
    }
}

export default mongoConnection;