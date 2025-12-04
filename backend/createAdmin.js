import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import bcrypt from "bcryptjs";

dotenv.config();

const createAdmin = async () => {
    try {
        await connectDB();

        // Check if admin already exists
        const adminExists = await User.findOne({ email: "dikshamall853@gmail.com" });
        if (adminExists) {
            console.log("Admin already exists:", adminExists._id);
            process.exit();
        }

        // Hash password
        const hashedPassword = await bcrypt.hash("Di23ks67ha", 10);

        // Create admin
        const admin = await User.create({
            name: "dikshamall",
            email: "dikshamall853@gmail.com",
            password: hashedPassword, // hashed password
            role: "admin",
        });

        console.log("ADMIN CREATED!");
        console.log("Admin ID:", admin._id);

        process.exit();
    } catch (error) {
        console.error("ERROR:", error);
        process.exit(1);
    }
};

createAdmin();

//Admin already exists: new ObjectId("692f50393c865ce1064c5e9b")