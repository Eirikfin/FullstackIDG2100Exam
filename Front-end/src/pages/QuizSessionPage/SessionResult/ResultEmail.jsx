import { useState } from "react";
import { useParams } from "react-router-dom";
import { InactivityRedirect } from "../../../hooks/inactivity";
import styles from './resultEmail.module.scss';

export default function SessionEmail() {
    InactivityRedirect();

    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const { sessionId } = useParams();


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);
        try {
            const res = await fetch(import.meta.env.VITE_API_URL + `/api/v1/session/${sessionId}/email`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            if (res.ok) {
                setSent(true);
            } else {
                setError("Failed to send results. Please try again.");
            }
        } catch {
            setError("Network error. Please try again.");
        } finally {
            setIsSubmitting(false)
        }
    };

    return (
        <div className={styles.emailContainer}>
            {!sent ? (
                <form onSubmit={handleSubmit}>
                    <label>
                        If you want to receive your results, you can enter your email here:
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                    </label>
                    <button type="submit" disabled={!email || isSubmitting}>Send Results</button>
                </form>
            ) : (
                <p>Results sent! Please check your email, if the results aren't there check your spam folder</p>
            )}
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}