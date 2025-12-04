import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api"; // if you have the api helper; otherwise remove

export default function CreateBlog() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState(null);
    const [category, setCategory] = useState("Technology");
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            // If you have backend: send multipart/form-data
            if (api) {
                const form = new FormData();
                form.append("title", title);
                form.append("content", content);
                form.append("category", category);
                if (image) form.append("image", image);

                await api.post("/blogs", form, {
                    headers: { "Content-Type": "multipart/form-data" },
                });
            }
            // For now just navigate home
            navigate("/");
        } catch (err) {
            console.error(err);
            alert("Error creating post");
        }
    };

    return (
        <div className="page-card">
            <h2>Create Blog</h2>
            <form onSubmit={submit} className="create-form">
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
                <select value={category} onChange={e => setCategory(e.target.value)}>
                    <option>Technology</option>
                    <option>Coding</option>
                    <option>Lifestyle</option>
                    <option>AI</option>
                    <option>Education</option>
                </select>
                <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Write your article..." rows={10} required />
                <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />
                <div className="form-actions">
                    <button type="submit" className="btn-primary">Publish</button>
                    <button type="button" onClick={() => { setTitle(""); setContent(""); setImage(null); }} className="btn-ghost">Reset</button>
                </div>
            </form>
        </div>
    );
}
