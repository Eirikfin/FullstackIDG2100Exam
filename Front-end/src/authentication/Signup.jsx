import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/apiClient";
import NavMenu from "../components/NavMenu/NavMenu";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();
    const usernameRegex = /^[a-zA-Z]{3,16}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!usernameRegex.test(username)) {
            setError("Username must be 3-16 characters and only contain letters");
            return;
        }

        if (!passwordRegex.test(password)) {
            setError("Password must be at least 8 characters, include uppercase, lowercase, a number, and a special character");
            return;
        }

        if (!emailRegex.test(email)) {
            setError("Please enter a valid email address");
            return;
        }

        try {
            const res = await fetch(import.meta.env.VITE_API_URL + "/api/v1/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ username, email, password }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message);
            setSuccess("Signup successful! Please check your email to verify your account");
            setUsername("");
            setPassword("");
            setEmail("");
        } catch (err) {
            setError(err.message || "Signup failed");
        }
    }

    return (
        <>
            <NavMenu />
            <div className="login-container">
                <form className="login-form" onSubmit={handleSubmit}>

                    <div>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="Email"
                            required
                        />
                    </div>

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
                    {success && <div style={{ color: "green" }}>{success}</div>}
                </form>

                {/* Image taken from Pixabay: https://pixabay.com/illustrations/ai-generated-cat-eye-feline-vision-8700383/ */}
                <img src="/pixabay-popmelon-8700383_1280.jpg" alt="A close-up view of a cat's eye, showing a vertically slit pupil surrounded by a textured iris of turquoise and amber, with fine bluish-gray fur framing the lens." />
            </div>
        </>
    );
}