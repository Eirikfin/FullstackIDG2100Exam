// Taken from Oblig 3, VulcanicLogic / Adrian
import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import QuizCard from '@/components/QuizCard/QuizCard';
import Button from '@/components/Button/Button';
import styles from './researcherPage.module.scss';
import LoadingSpinner from '@/components/LoadingSpinner';

// grabs the researchers from the database and uses it to render their profile
export default function ResearcherProfile() {
    const { id } = useParams();
    const [researcher, setResearcher] = useState(null);
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 5;

    // fetch researcher once when ID changes
    useEffect(() => {
        async function loadResearcher() {
            setLoading(true);
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/researchers/${id}`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                setResearcher(data.researcher);
            } catch (e) {
                console.error(e);
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        loadResearcher();
    }, [id]);

    // fetch quizzes when page or ID changes
    useEffect(() => {
        async function loadQuizzes() {
            setLoading(true);
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/quizzes?researcherId=${id}&page=${page}&limit=${limit}`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                setQuizzes(data.quizzes || []);
                setTotalPages(data.totalPages || 1);
            } catch (e) {
                console.error(e);
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        loadQuizzes();
    }, [id, page]);


    // stops code execution if profile is still loading, there is an error or the researcher wasn't found
    if (loading) return <LoadingSpinner />;
    if (error) return <p className={styles.error}>Error: {error}</p>;
    if (!researcher) return <p>Researcher not found</p>;

    // renders the researcher profile
    return (
        <div>
            <main className={''}>
                <div className={styles.researcherProfilePic}>
                    <img
                        src={`${import.meta.env.VITE_API_URL}${researcher.profilePicFilename}`}
                        alt={researcher.firstname}
                        className={styles.img}
                    />

                    <div className={styles.col}>
                        <span className={styles.researcher__title}>Researcher</span>
                        <h1 className='title'>{researcher.firstname} {researcher.lastname}</h1>
                        <p>{researcher.description}</p>
                    </div>
                </div>

                <section className={styles.pageContainer}>
                    <h2 className='title'>{researcher.firstname}'s quizzes</h2>
                    {quizzes.length === 0 ? (
                        <p>{researcher.firstname} hasn't contributed to any quizzes yet</p>
                    ) : (
                        <>
                            <div className={styles.quizList}>
                                {quizzes.map(q => (
                                    <QuizCard key={q._id} quiz={q} />
                                ))}
                            </div>
            
                            <div className={styles.pagination}>
                                <Button disabled={page === 1} onClick={() => setPage(prev => prev - 1)} title="prev" style="square" size="small" />
                                <span>Page {page} of {totalPages}</span>
                                <Button disabled={page === totalPages} onClick={() => setPage(prev => prev + 1)} title="next" style="square" size="small" variant="border" />
                            </div>
                        </>
                    
                    )}
                </section>
            </main>
        </div>
    );
}
