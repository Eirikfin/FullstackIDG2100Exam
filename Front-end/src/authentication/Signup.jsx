import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/apiClient";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        try {
            const res = await fetch(import.meta.env.VITE_API_URL + "/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ username, password }),
            });
            if (!res.ok) throw new Error((await res.json()).message);
            // Optionally log in the user right after signup:
            await login({ username, password });
            navigate("/login");
        } catch (err) {
            setError(err.message || "Signup failed");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
            <button type="submit">Sign Up</button>
            {error && <div>{error}</div>}
        </form>
    );
}