import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import styles from './AuthPages.module.scss';
import Logo from '@/components/Logo/Logo';
import clsx from 'clsx';

export default function ResetPassword() {
    const [searchParams] = useSearchParams();
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [confirm, setConfirm] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    const navigate = useNavigate();

    const token = searchParams.get("token");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!token) {
            setMessage("Invalid or missing reset token");
            return;
        }
        if (!passwordRegex.test(password)) {
            setError("Password must be at least 8 characters, include uppercase, lowercase, a number, and a special character");
            return;
        }
        if (password !== confirm) {
            setMessage("Passwords do not match");
            return;
        }
        setLoading(true);
        setMessage("");
        try {
            const res = await fetch(import.meta.env.VITE_API_URL + "/api/v1/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, password }),
            });
            const data = await res.json();
            if (res.ok) {
                setMessage("Password has been reset! Redirecting to login");
                setTimeout(() => navigate("/login"), 2000);
            } else {
                setMessage(data.message || "Password reset failed");
            }
        } catch {
            setMessage("Password reset failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.panel}>
                <Logo className={styles.logo} />
                <div className={styles.col}>
                    <h1 className="title">Reset Password</h1>
                    {message && <p>{message}</p>}
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.input}>
                            <label htmlFor="password">New password</label>
                            <input
                                type="password"
                                placeholder="New password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                disabled={loading}
                                required
                            />
                        </div>
                        <div className={styles.input}>
                            <label htmlFor="confirm">Confirm new password</label>
                            <input
                                type="password"
                                placeholder="Confirm new password"
                                value={confirm}
                                onChange={e => setConfirm(e.target.value)}
                                disabled={loading}
                                required
                            />
                        </div>
                        <button className={styles.button} type="submit" disabled={loading}>Reset Password</button>
                        {error && <div className={styles.error}>{error}</div>}
                    </form>
                </div>
            </div>
            <img className={clsx(styles.panel, styles.img)} src="/pixabay-popmelon-8700383_1280.jpg" alt="A close-up view of a cat's eye, showing a vertically slit pupil surrounded by a textured iris of turquoise and amber, with fine bluish-gray fur framing the lens." />
        </div>
    );
}