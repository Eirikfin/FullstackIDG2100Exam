import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function VerifyEmail() {
    const [searchParams] = useSearchParams();
    const [message, setMessage] = useState("Verifying...");
    const navigate = useNavigate();

    useEffect(() => {
        const token = searchParams.get("token");
        if (!token) {
            setMessage("Invalid verification link.");
            return;
        }
        fetch(import.meta.env.VITE_API_URL + `/api/v1/auth/verify-email?token=${token}`)
            .then(res => res.json())
            .then(data => {
                if (data.message?.toLowerCase().includes("verified")) {
                    setMessage("Email verified! You can now log in.");
                    setTimeout(() => navigate("/login"), 2000);
                } else {
                    setMessage(data.message || "Verification failed.");
                }
            })
            .catch(() => setMessage("Verification failed."));
    }, [searchParams, navigate]);

    return (
        <div className="verify-email-container">
            <h2>{message}</h2>
        </div>
    );
}