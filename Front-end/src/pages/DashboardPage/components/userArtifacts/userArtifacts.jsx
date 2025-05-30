import { useState, useEffect } from "react";
import { ArtifactRender } from "@/components/ArtifactRender/ArtifactRender";
import LoadingSpinner from "@/components/LoadingSpinner";
import styles from "./UserArtifacts.module.scss";

const apiUrl = import.meta.env.VITE_API_URL;

export default function UserArtifacts({ accessToken }) {
    const [artifacts, setArtifacts] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${apiUrl}/api/v1/artifact/user`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                    },
                });

                const data = await response.json();

                if (!response.ok) {
                    setError(data.message || "Failed to fetch artifacts");
                    throw new Error(data.error || "Request failed");
                }

                setArtifacts(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [accessToken]);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className={styles.container}>
            {artifacts.length === 0 ? (
                <p>No artifacts found.</p>
            ) : (
                artifacts.map((artifact) => (
                    <div className={styles.card} key={artifact?._id}>
                        <ArtifactRender artifact={artifact.artifact} />
                    </div>
                ))
            )}
        </div>
    );
}
