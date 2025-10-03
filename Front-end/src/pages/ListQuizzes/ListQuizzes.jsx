// Taken from Oblig 3, VulcanicLogic / Adrian
import { useState, useEffect } from 'react';
import QuizCard from '@/components/QuizCard/QuizCard';
import Button from '@/components/Button/Button';
import styles from './ListQuizzes.module.scss';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function ListQuizzes() {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 5;

    const fetchQuizzes = async (page) => {
        setLoading(true);
        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/api/v1/quizzes?page=${page}&limit=${limit}`
            );
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            setQuizzes(data.quizzes);
            setTotalPages(data.totalPages);
        } catch (e) {
            console.error(e);
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuizzes(page);
    }, [page]);

    if (loading) return <LoadingSpinner />;
    if (error) return <p className={styles.error}>Error: {error}</p>;

    return (
        <div>
            <section className={styles.pageContainer}>
                <h1 className="title">Latest Quizzes</h1>
                {/* <p>Click on a quiz to participate</p> */}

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
            </section>
        </div>
    );
}
