import express from "express";
import Blog from "../models/Blog.js";
import auth from "../middleware/auth.js";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

// multer storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// upload helper
function uploadToCloudinary(buffer, folder = "blog_images") {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder }, (error, result) => {
            if (error) return reject(error);
            resolve(result);
        });
        stream.end(buffer);
    });
}

// CREATE BLOG
router.post("/", auth, upload.single("image"), async (req, res) => {
    try {
        const { title, content } = req.body;

        let image, image_public_id;

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            image = result.secure_url;
            image_public_id = result.public_id;
        }

        const blog = await Blog.create({
            title,
            content,
            image,
            image_public_id,
            author: req.user.id,
        });

        res.json(blog);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET ALL BLOGS
router.get("/", async (req, res) => {
    try {
        const blogs = await Blog.find()
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        res.json(blogs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET ONE
router.get("/:id", async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id)
            .populate("author", "name email");

        if (!blog) return res.status(404).json({ message: "Not found" });

        res.json(blog);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ message: "Not found" });

        // If you used cloudinary and stored public id, you could remove image here.
        await Blog.findByIdAndDelete(req.params.id);
        res.json({ message: "Blog deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
