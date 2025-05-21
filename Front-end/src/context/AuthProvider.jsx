import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState();
    const getAccessToken = () => accessToken;

    useEffect(() => {
        async function fetchRefresh() {
            try {
                const res = await fetch(import.meta.env.VITE_API_URL + "/api/v1/auth/refresh", {
                    method: "POST",
                    credentials: "include",
                });
                if (res.ok) {
                    const data = await res.json();
                    setAccessToken(data.accessToken);
                }
            } catch (err) {
                console.error("Error fetching refresh token:", err);
            }
        }
        fetchRefresh();
    }, []);

    return (
        <AuthContext.Provider value={{ accessToken, setAccessToken, getAccessToken }}>
            {children}
        </AuthContext.Provider>
    );
}