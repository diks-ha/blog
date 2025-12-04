import mongoose from "mongoose";
import dotenv from "dotenv";
import Blog from "./models/Blog.js";
import blogsData from "./blogData.js";

dotenv.config();

async function seedBlogs() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        await Blog.deleteMany();
        console.log("Old blogs removed");

        await Blog.insertMany(blogsData);
        console.log("Sample blogs added!");

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

seedBlogs();
