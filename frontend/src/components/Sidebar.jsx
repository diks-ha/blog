import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { getUser } from "../utils/auth";

export default function Sidebar({ dark, setDark }) {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const navClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

    return (
        <>
            {/* Mobile top bar */}
            <div className="mobile-top">
                <button className="hambtn" onClick={() => setOpen((s) => !s)}>
                    ☰
                </button>
                <div className="mobile-brand" onClick={() => navigate("/")}>MyBlog</div>
            </div>

            <aside className={`sidebar ${open ? "open" : ""}`}>
                <div className="sidebar-top">
                    <div className="brand" onClick={() => navigate("/")}>
                        <div className="logo">✦</div>
                        <div className="brand-text">
                            <h1>MyBlog</h1>
                            <small>Write & Share</small>
                        </div>
                    </div>

                    <nav className="nav">
                        <NavLink to="/" className={navClass} onClick={() => setOpen(false)}>
                            <span className="icon">🏠</span>
                            <span>Home</span>
                        </NavLink>

                        <NavLink to="/create" className={navClass} onClick={() => setOpen(false)}>
                            <span className="icon">✍️</span>
                            <span>Create</span>
                        </NavLink>

                        {/* Admin link - visible when user is logged in */}
                        {getUser() && (
                            <NavLink to="/admin" className={navClass} onClick={() => setOpen(false)}>
                                <span className="icon">🛠️</span>
                                <span>Admin</span>
                            </NavLink>
                        )}

                        <NavLink to="/login" className={navClass} onClick={() => setOpen(false)}>
                            <span className="icon">🔐</span>
                            <span>Login</span>
                        </NavLink>

                        <NavLink to="/register" className={navClass} onClick={() => setOpen(false)}>
                            <span className="icon">🧾</span>
                            <span>Register</span>
                        </NavLink>
                    </nav>
                </div>

                <div className="sidebar-bottom">
                    <button className="dark-toggle" onClick={() => setDark((p) => !p)}>
                        {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
                    </button>

                    <div className="sidebar-footer">
                        <small>© {new Date().getFullYear()} MyBlog</small>
                    </div>
                </div>
            </aside>
        </>
    );
}
