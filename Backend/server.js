import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRoute from "./routes/userRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

//app config
const app = express();
const PORT = process.env.PORT || 4000;

//middleware
app.use(express.json());
app.use(cors());
// dotenv.config();
app.use(express.urlencoded({ extended: true }));

//Db connection
connectDB();

//api routes/endpoints
app.use("/api/foods", foodRouter);
app.use("/images", express.static("uploads")); // serve static files from uploads directory
app.use("/api/user", userRoute);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

//mongodb+srv://GUNJESH:GUNJESH@cluster0.e9auas3.mongodb.net/?
