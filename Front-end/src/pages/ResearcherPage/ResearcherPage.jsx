// Mostly taken from Oblig 3, VulcanicLogic / Adrian
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './researcherPage.module.scss';
import LoadingSpinner from '@/components/LoadingSpinner';

// shows a list of all researchers 
export default function ResearchersPage() {
    const [researchers, setResearchers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // retrieve the researchers from the db
    useEffect(() => {
        async function load() {
            try {
                const res = await fetch(import.meta.env.VITE_API_URL + '/api/v1/researchers');
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const { researchers } = await res.json();
                setResearchers(researchers);
            } catch (e) {
                console.error(e);
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    // stops execution if stil loading or there is an error
    if (loading) return <LoadingSpinner />;
    if (error) return <p className={styles.error}>Error: {error}</p>;

    // renders the researchers in a list
    return (
        <div className={styles.pageContainer}>
            <h1>Researchers</h1>
            <p>Click on a profile picture to view details</p>

            {researchers.length === 0 ? (
                <p>No researchers found</p>
            ) : (
                <div className={styles.researcherGrid}>
                    {researchers.map(r => (
                        <div key={r._id} className={styles.researcherProfilePic}>
                            <Link to={`/researcher/${r._id}`}>
                                <img src={`${import.meta.env.VITE_API_URL}/api/v1/uploads/${r.profilePicFilename.replace(/^\/?uploads\//, '')}`} alt={r.firstname} className={styles.researcherImage} />
                                <h2>{r.firstname} {r.lastname}</h2>
                            </Link>
                            <p>{r.title}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}