import React from "react";
import { useState, useEffect } from "react";
import API from "../api/api";
import { useNavigate, useParams } from "react-router-dom";

export default function EditBlog() {
    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        API.get(`/blogs/${id}`).then(res => {
            setTitle(res.data.title);
            setContent(res.data.content);
        }).catch(console.error);
    }, [id]);

    const submit = async (e) => {
        e.preventDefault();
        try {
            const form = new FormData();
            form.append("title", title);
            form.append("content", content);
            if (image) form.append("image", image);

            await API.put(`/blogs/${id}`, form, { headers: { "Content-Type": "multipart/form-data" } });
            navigate(`/blog/${id}`);
        } catch (err) {
            alert(err.response?.data?.message || "Error updating");
        }
    };

    return (
        <form onSubmit={submit}>
            <h2>Edit Blog</h2>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" style={{ width: "100%", padding: 8, marginBottom: 8 }} />
            <textarea value={content} onChange={e => setContent(e.target.value)} style={{ width: "100%", padding: 8, minHeight: 150 }} />
            <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />
            <button type="submit" style={{ marginTop: 8 }}>Save</button>
        </form>
    );
}
