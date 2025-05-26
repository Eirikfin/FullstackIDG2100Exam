import { useState } from "react";
import { /* useNavigate */ Link } from "react-router-dom";
// import { login } from "@/api/apiClient";
import Logo from '@/components/Logo/Logo'
import styles from './AuthPages.module.scss';
import clsx from 'clsx';

export default function Signup() {
    // const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const usernameRegex = /^[a-zA-Z]{3,16}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!usernameRegex.test(username, firstname, lastname)) {
            setError("Names must be 3-16 characters and only contain letters");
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
                body: JSON.stringify({ username, firstname, lastname, email, password }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message);
            setSuccess("Signup successful! Please check your email to verify your account");
            setUsername("");
            setFirstname("");
            setLastname("");
            setPassword("");
            setEmail("");
        } catch (err) {
            setError(err.message || "Signup failed");
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.panel}>
                <Logo className={styles.logo} />
                <div className={styles.col}>
                    <h1 className="title">Sign up</h1>
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.input}>
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="Email"
                                required
                            />
                        </div>

                        <div className={styles.input}>
                            <label htmlFor="username">Username</label>
                            <input
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                placeholder="Username" />
                        </div>

                        <div className={styles.input}>
                            <label htmlFor="firstname">First Name</label>
                            <input
                                value={firstname}
                                onChange={e => setFirstname(e.target.value)}
                                placeholder="First Name" />
                        </div>

                        <div className={styles.input}>
                            <label htmlFor="lastname">Last Name</label>
                            <input
                                value={lastname}
                                onChange={e => setLastname(e.target.value)}
                                placeholder="Last Name" />
                        </div>

                        <div className={styles.input}>
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Password" />
                        </div>

                        <button
                            className={styles.button}
                            type="submit">Sign up
                        </button>
                        <span className={styles.info}>Already have an account? <Link to="/login" className={styles.link}>Login</Link></span>

                        {error && <div>{error}</div>}
                        {success && <div style={{ color: "green" }}>{success}</div>}
                    </form>
                </div>
            </div>
            {/* Image taken from Pixabay: https://pixabay.com/illustrations/ai-generated-cat-eye-feline-vision-8700383/ */}
            <img className={clsx(styles.panel, styles.img)} src="/pixabay-popmelon-8700383_1280.jpg" alt="A close-up view of a cat's eye, showing a vertically slit pupil surrounded by a textured iris of turquoise and amber, with fine bluish-gray fur framing the lens." />
        </div>
    );
}
