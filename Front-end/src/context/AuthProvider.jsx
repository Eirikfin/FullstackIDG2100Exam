import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const getAccessToken = () => accessToken;

    useEffect(() => {
        async function fetchRefresh() {
            try {
                setLoading(true);
                const res = await fetch(import.meta.env.VITE_API_URL + "/api/v1/auth/refresh", {
                    method: "POST",
                    credentials: "include",
                });
                
                if (res.ok) {
                    const data = await res.json();
                    // console.log(data.accessToken);
                    setAccessToken(data.accessToken);
                    const decoded = jwtDecode(data.accessToken);
                    setUser(decoded);
                } else {
                    console.log(res)
                    setAccessToken(null);
                    setUser(null);
                }
            } catch (err) {
                console.error("Error fetching refresh token:", err);
                setAccessToken(null);
                setUser(null);
            } finally {
                setLoading(false)
            }
        }
        fetchRefresh();
    }, []);

    return (
        <AuthContext.Provider value={{ accessToken, setAccessToken, getAccessToken, user, setUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
}
