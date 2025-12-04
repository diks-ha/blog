import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/api";

export default function BlogDetails() {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [comment, setComment] = useState("");
    const [refresh, setRefresh] = useState(0);

    useEffect(() => {
        let mounted = true;
        const load = async () => {
            try {
                setLoading(true);
                const res = await API.get(`/blogs/${id}`);
                if (!mounted) return;
                setBlog(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
        return () => { mounted = false; };
    }, [id, refresh]);

    if (loading) return <div className="page-card"><p>Loading...</p></div>;
    if (!blog) return <div className="page-card"><p>Post not found.</p></div>;

    const addComment = async (e) => {
        e.preventDefault();
        if (!comment.trim()) return;
        try {
            await API.post(`/blogs/${id}/comment`, { text: comment });
            setComment("");
            setRefresh((r) => r + 1);
        } catch (err) {
            alert(err.response?.data?.message || "Failed to add comment");
        }
    };

    const toggleLike = async () => {
        try {
            await API.post(`/blogs/${id}/like`);
            setRefresh((r) => r + 1);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="page-card">
            <img src={blog.image || "https://picsum.photos/1200/400"} alt="" style={{ width: "100%", height: 360, objectFit: "cover", borderRadius: 8 }} />
            <div style={{ padding: 16 }}>
                <h1 style={{ margin: "8px 0" }}>{blog.title}</h1>
                <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                    <small>By {blog.author?.name || blog.author || "Unknown"}</small>
                    <small style={{ opacity: 0.7 }}>{new Date(blog.createdAt).toLocaleString()}</small>
                </div>

                <div style={{ marginBottom: 16 }} dangerouslySetInnerHTML={{ __html: blog.content }} />

                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <button className="btn-primary" onClick={toggleLike}>👍 Like ({blog.likes?.length || 0})</button>
                </div>

                <hr style={{ margin: "18px 0" }} />

                {/* Comments */}
                <h3>Comments</h3>
                <form onSubmit={addComment} style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                    <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Write a comment..." style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #e6e9ef" }} />
                    <button type="submit" className="btn-primary">Post</button>
                </form>

                {blog.comments?.length ? blog.comments.map(c => (
                    <div key={c._id || Math.random()} style={{ padding: 12, background: "rgba(0,0,0,0.03)", borderRadius: 8, marginBottom: 8 }}>
                        <small style={{ fontWeight: 600 }}>{c.user?.name || c.user || "User"}</small>
                        <div style={{ marginTop: 6 }}>{c.text}</div>
                        <small style={{ opacity: 0.6 }}>{new Date(c.createdAt).toLocaleString()}</small>
                    </div>
                )) : <p style={{ opacity: 0.7 }}>No comments yet. Be the first to comment!</p>}
            </div>

            {/* Related posts (basic: from same category) */}
            <div style={{ marginTop: 18 }}>
                <h4>Related posts</h4>
                <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
                    {(blog.related || []).map(r => (
                        <Link key={r._id} to={`/blog/${r._id}`} className="card" style={{ width: 220 }}>
                            <img src={r.image || "https://picsum.photos/300"} style={{ height: 100, objectFit: "cover" }} />
                            <div style={{ padding: 8 }}>
                                <strong>{r.title}</strong>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
