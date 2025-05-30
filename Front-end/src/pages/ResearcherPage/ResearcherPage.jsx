// Mostly taken from Oblig 3, VulcanicLogic / Adrian
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '@/components/LoadingSpinner';
import ProfileCard from './components/ProfileCard/ProfileCard';
import Button from '@/components/Button/Button';
import styles from './researcherPage.module.scss';

// shows a list of all researchers 
export default function ResearchersPage() {
    const [researchers, setResearchers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 5;

    useEffect(() => {
        async function load() {
            setLoading(true);
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/researchers?page=${page}&limit=${limit}`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                setResearchers(data.researchers);
                setTotalPages(data.totalPages);
            } catch (e) {
                console.error(e);
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [page]);

    // stops execution if stil loading or there is an error
    if (loading) return <LoadingSpinner />;
    if (error) return <p className={styles.error}>Error: {error}</p>;

    // renders the researchers in a list
    return (
        <div className={styles.pageContainer}>
            <h1 className='title'>Researchers</h1>

            {researchers.length === 0 ? (
                <p>No researchers found</p>
            ) : (
                <div className={styles.quizList}>
                    {researchers.map(r => (
                        <div key={r._id} className={''}>
                            <Link to={`/researcher/${r._id}`} className={styles.link}>
                                <ProfileCard profile={r} />
                            </Link>
                            <p>{r.title}</p>
                        </div>
                    ))}
                </div>
            )}

            <div className={styles.pagination}>
                <Button disabled={page === 1} onClick={() => setPage(prev => prev - 1)} title="prev" style="square" size="small" />
                <span>Page {page} of {totalPages}</span>
                <Button disabled={page === totalPages} onClick={() => setPage(prev => prev + 1)} title="next" style="square" size="small" variant="border" />
            </div>
        </div>
    );
}
