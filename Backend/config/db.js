import mongoose from "mongoose";

const connectDB =async ()=>{
    await mongoose.connect(`mongodb+srv://GUNJESH:GUNJESH@cluster0.e9auas3.mongodb.net/food-del`).then(() => {
        console.log("DB connected ************************************************ successfully");
    }).catch((error) => {
        console.error("MongoDB connection failed:", error);
    });
}

export default connectDB;