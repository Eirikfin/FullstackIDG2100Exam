// Taken from Oblig 3, VulcanicLogic / Adrian
import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import styles from './researcherPage.module.scss';
import LoadingSpinner from '@/components/LoadingSpinner';

// grabs the researchers from the database and uses it to render their profile
export default function ResearcherProfile() {
    const { id } = useParams();
    const [researcher, setResearcher] = useState(null);
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function loadProfile() {
            try {
                // Find the researchers and quizzes by id
                const resResearcher = await fetch(import.meta.env.VITE_API_URL + `/api/v1/researchers/${id}`);
                if (!resResearcher.ok) throw new Error(`HTTP ${resResearcher.status}`);
                const data1 = await resResearcher.json();
                setResearcher(data1.researcher);

                // checks if they have authored any quizzes, remember that the quizzes have to be published to be shown
                const resQuizzes = await fetch(import.meta.env.VITE_API_URL + `/api/v1/quizzes?published=true&researcherId=${id}`);
                if (!resQuizzes.ok) throw new Error(`HTTP ${resQuizzes.status}`);
                const data2 = await resQuizzes.json();
                setQuizzes(data2.quizzes || data2);
            } catch (e) {
                console.error(e);
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        loadProfile();
    }, [id]);

    // stops code execution if profile is still loading, there is an error or the researcher wasn't found
    if (loading) return <LoadingSpinner />;
    if (error) return <p className={styles.error}>Error: {error}</p>;
    if (!researcher) return <p>Researcher not found</p>;

    // renders the researcher profile
    return (
        <div>
            <main className={styles.pageContainer}>
                <div className={styles.researcherProfilePic}>
                <img
                    src={`${import.meta.env.VITE_API_URL}/api/v1/uploads/${researcher.profilePicFilename.replace(/^\/?uploads\//, '')}`}
                    alt={researcher.firstname}
                    className={styles.researcherImage}
                />
                <h1>{researcher.firstname} {researcher.lastname}</h1>
                <h2>{researcher.title}</h2>
                <p>{researcher.description}</p>
                </div>

                <section className={styles.pageContainer}>
                    <h3>{researcher.firstname} has contributed to making these quizzes</h3>
                    {quizzes.length === 0 ? (
                        <p>{researcher.firstname} hasn't contributed to any quizzes yet</p>
                    ) : (
                        quizzes.map(q => (
                            <div className={styles.researcherQuizzes} key={q._id}>
                                <Link to={`${q._id}`}>{q.cover.title}</Link>
                            </div>
                        ))
                    )}
                </section>

                <Link to="/contributors">Back to all contributors</Link>
            </main>
        </div>
    );
}