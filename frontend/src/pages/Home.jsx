import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

export default function Home() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [page, setPage] = useState(1);
    const perPage = 6;

    const categories = ["all", "Technology", "Coding", "Lifestyle", "AI", "Education"];

    useEffect(() => {
        let mounted = true;
        const load = async () => {
            try {
                setLoading(true);
                const res = await API.get("/blogs");
                if (!mounted) return;
                setBlogs(res.data || []);
            } catch (err) {
                console.error("Failed to fetch blogs", err);
            } finally {
                setLoading(false);
            }
        };
        load();
        return () => { mounted = false; };
    }, []);

    const filtered = blogs.filter((b) => {
        const matchCategory = category === "all" || (b.category || "General") === category;
        const matchSearch = b.title.toLowerCase().includes(search.toLowerCase());
        return matchCategory && matchSearch;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    const start = (page - 1) * perPage;
    const paginated = filtered.slice(start, start + perPage);

    return (
        <div className="home-root">
            <div className="home-container">
                <div className="home-top">
                    <input
                        className="search-input"
                        placeholder="Search blogs..."
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                    />
                    <div className="home-cta">
                        <Link to="/create" className="btn-primary">✍️ Write a Post</Link>
                    </div>
                </div>

                <section className="hero">
                    <h2>Explore Amazing Blogs</h2>
                    <p>Learn, grow and share — topics on Tech, Coding, AI, Lifestyle.</p>
                </section>

                <div className="content-grid">
                    <div className="content-left">
                        <div className="filters">
                            {categories.map((c) => (
                                <button
                                    key={c}
                                    className={c === category ? "chip active" : "chip"}
                                    onClick={() => { setCategory(c); setPage(1); }}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>

                        {loading ? (
                            <p style={{ padding: 24 }}>Loading posts...</p>
                        ) : paginated.length === 0 ? (
                            <p style={{ padding: 24 }}>No posts found.</p>
                        ) : (
                            <div className="cards-grid">
                                {paginated.map((b) => (
                                    <article key={b._id} className="card">
                                        <img className="card-image" src={b.image || "https://picsum.photos/800/450"} alt={b.title} />
                                        <div className="card-body">
                                            <span className="card-cat">{b.category || "General"}</span>
                                            <h3 className="card-title">{b.title}</h3>
                                            <p className="card-desc">{(b.content || "").slice(0, 160)}...</p>
                                            <div className="card-footer">
                                                <small>By {b.author?.name || b.author || "Unknown"}</small>
                                                <Link to={`/blog/${b._id}`} className="read-more">Read More →</Link>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        <div className="pagination">
                            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button key={i} className={page === i + 1 ? "page active" : "page"} onClick={() => setPage(i + 1)}>
                                    {i + 1}
                                </button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
                        </div>
                    </div>

                    <aside className="content-right">
                        <div className="trending-box">
                            <h4>🔥 Trending</h4>
                            {blogs.filter(b => b.trending).slice(0, 5).map(t => (
                                <div key={t._id} className="trend-item">
                                    <img src={t.image || "https://picsum.photos/80"} alt={t.title} />
                                    <div>
                                        <p className="trend-title">{t.title}</p>
                                        <small className="trend-cat">{t.category}</small>
                                    </div>
                                </div>
                            ))}
                            {blogs.filter(b => b.trending).length === 0 && <p style={{ opacity: 0.7 }}>No trending posts yet.</p>}
                        </div>

                        <div className="about-box">
                            <h4>About</h4>
                            <p>Welcome! This is your blog dashboard. Connect the backend to show real posts.</p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
