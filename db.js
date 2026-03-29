import mongoose from "mongoose";
const connectDB = async () =>{
    try {
        await mongoose.connect("mongodb+srv://satyaprakash:ZbMHeCGAhLKQTOJF@100xclusters.bskpgwl.mongodb.net/myapp")
        console.log("DB connected successfully")
    } catch (error) {
            console.error('MongoDB connection failed:', error.message);
process.exit(1)
    }
}

export default connectDB