// Taken from Oblig 3, VulcanicLogic / Adrian
import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import NavMenu from '../../components/NavMenu/NavMenu';

// grabs the researchers from the database and uses it to render their profile
export default function ResearcherProfile() {
    const { id } = useParams();
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function loadQuizzes() {
            try {
                const res2 = await fetch(import.meta.env.VITE_API_URL + `/api/v1/quizzes?published=true`);
                if (!res2.ok) throw new Error(`HTTP ${res2.status}`);
                const data2 = await res2.json();
                setQuizzes(data2.quizzes || data2);
            } catch (e) {
                console.error(e);
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        loadQuizzes();
    }, [id]);

    if (loading) return <p>Loading profile, hold on..</p>;
    if (error) return <p className="error">Error: {error}</p>;

    return (
        <div>
            <NavMenu />
            <main className="page-container">
                <section className='page-container'>
                    <h1>Currently Available Quizzes</h1>
                    <p>Click on a quiz to participate</p>
                    {quizzes.map(q => (
                        <div className='researcher-quizzes' key={q._id}>
                            <Link to={`${q._id}`}>{q.cover.title}</Link>
                        </div>
                    ))}
                </section>
            </main>
        </div>
    );
}