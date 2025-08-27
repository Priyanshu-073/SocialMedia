import mongoose from "mongoose";

const connectDB = async () => {
    try {
        // mongoose.connection.on('connected', () => console.log("Database connected"))
        await mongoose.connect(`${process.env.MONGODB_URL}/pingup`).then(() => console.log("Database connected"))
    } catch (error) {
        console.log(error.message);
    }
}
export default connectDB;