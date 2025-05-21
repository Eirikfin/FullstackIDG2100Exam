import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/apiClient";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const usernameRegex = /^[a-zA-Z]{3,16}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (!usernameRegex.test(username)) {
            setError("Username must be 3-16 characters and only contain letters");
            return;
        }
        if (!passwordRegex.test(password)) {
            setError("Password must be at least 8 characters, include uppercase, lowercase, a number, and a special character.");
            return;
        }

        try {
            const res = await fetch(import.meta.env.VITE_API_URL + "/api/v1/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ username, password }),
            });
            if (!res.ok) throw new Error((await res.json()).message);
            await login({ username, password });
            navigate("/login");
        } catch (err) {
            setError(err.message || "Signup failed");
        }
    }

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <div>
                    <input
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        placeholder="Username" />
                </div>

                <div>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Password" />
                </div>

                <div>
                    <button
                        className="login-button"
                        type="submit">Sign Up
                    </button>

                </div>
                {error && <div>{error}</div>}
            </form>

            <img src="/coverimage.jpg" alt="mickey mouse peace" />
        </div>
    );
}