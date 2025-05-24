// Taken from Oblig 3, VulcanicLogic / Adrian
import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import NavMenu from '../../components/NavMenu/NavMenu';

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
                const res1 = await fetch(import.meta.env.VITE_API_URL + `/api/v1/researchers/${id}`);
                if (!res1.ok) throw new Error(`HTTP ${res1.status}`);
                const data1 = await res1.json();
                setResearcher(data1.researcher);

                // checks if they have authored any quizzes, remember that the quizzes have to be published to be shown
                const res2 = await fetch(import.meta.env.VITE_API_URL + `/api/v1/quizzes?researcherId=${id}&published=true`);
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
        loadProfile();
    }, [id]);

    // stops code execution if profile is still loading, there is an error or the researcher wasn't found
    if (loading) return <p>Loading profile, hold on..</p>;
    if (error) return <p className="error">Error: {error}</p>;
    if (!researcher) return <p>Researcher not found</p>;

    // renders the researcher profile
    return (
        <div>
            <NavMenu />
            <main className="page-container">
                <img
                    src={`${import.meta.env.VITE_API_URL}${researcher.profilePicFilename}`}
                    alt={researcher.username}
                    className="researcher-profile-pic"
                />
                <h1>{researcher.username}</h1>
                <h2>{researcher.title}</h2>
                <p>{researcher.description}</p>

                <section className='page-container'>
                    <h3>{researcher.username} has contributed to making these quizzes</h3>
                    {quizzes.length === 0 ? (
                        <p>{researcher.username} hasn't contributed to any quizzes yet</p>
                    ) : (
                        quizzes.map(q => (
                            <div className='researcher-quizzes' key={q._id}>
                                <Link to={`/consent/${q._id}`}>{q.cover.title}</Link>
                            </div>
                        ))
                    )}
                </section>

                <Link to="/contributors">Back to all contributors</Link>
            </main>
        </div>
    );
}