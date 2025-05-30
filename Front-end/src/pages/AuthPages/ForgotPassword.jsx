import { useState } from "react";
import styles from './AuthPages.module.scss';
import Logo from '@/components/Logo/Logo';
import clsx from 'clsx';

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        try {
            await fetch(import.meta.env.VITE_API_URL + '/api/v1/auth/forgot-password', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            setMessage("If you registered with that email, password reset instructions will arrive shortly.")
        } catch {
            setMessage("If you registered with that email, password reset instructions will arrive shortly.")
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.panel}>
                <Logo className={styles.logo} />
                <div className={styles.col}>
                    <h1 className="title">Forgot Password</h1>
                    {message && <p>{message}</p>}
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.input}>
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>
                        <button className={styles.button} type="submit" disabled={loading}>Send Reset Link</button>
                    </form>
                </div>
            </div>
            <img className={clsx(styles.panel, styles.img)} src="/pixabay-popmelon-8700383_1280.jpg" alt="A close-up view of a cat's eye, showing a vertically slit pupil surrounded by a textured iris of turquoise and amber, with fine bluish-gray fur framing the lens." />
        </div>
    );
}