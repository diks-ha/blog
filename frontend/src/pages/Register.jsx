import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api"; // optional

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            if (api) {
                const res = await api.post("/auth/register", { name, email, password });
                localStorage.setItem("token", res.data.token);
            }
            navigate("/");
        } catch (err) {
            alert(err.response?.data?.message || "Register failed");
        }
    };

    return (
        <div className="page-card small">
            <h2>Register</h2>
            <form onSubmit={submit} className="auth-form">
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
                <div className="form-actions">
                    <button type="submit" className="btn-primary">Register</button>
                </div>
            </form>
        </div>
    );
}
