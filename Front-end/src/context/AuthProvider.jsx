import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState(null);
    const [user, setUser] = useState(null);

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
                    const decoded = jwtDecode(data.accessToken);
                    setUser(decoded);
                    console.log(decoded);
                }
            } catch (err) {
                console.error("Error fetching refresh token:", err);
            }
        }
        fetchRefresh();
    }, []);

    return (
        <AuthContext.Provider value={{ accessToken, setAccessToken, getAccessToken, user }}>
            {children}
        </AuthContext.Provider>
    );
}
