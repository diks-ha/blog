import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout, getUser } from "../utils/auth";

export default function Navbar() {
    const navigate = useNavigate();
    const user = getUser();

    const doLogout = () => { logout(); navigate("/"); };

    return (
        <nav style={{ padding: 10, background: "#f3f3f3", display: "flex", justifyContent: "space-between" }}>
            <div>
                <Link to="/" style={{ marginRight: 15 }}>Home</Link>
                <Link to="/create">Create</Link>
            </div>
            <div>
                {user ? (
                    <>
                        <span style={{ marginRight: 10 }}>Hi, {user.name}</span>
                        <button onClick={doLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{ marginRight: 10 }}>Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}
