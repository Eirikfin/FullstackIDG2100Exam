// Taken from Oblig 3, VulcanicLogic / Adrian

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import NavMenu from '../../components/NavMenu/NavMenu';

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
    if (loading) return <p>Loading researchers..</p>;
    if (error) return <p className='error'>Error: {error}</p>;

    // renders the researchers in a list 
    return (
        <div>
        <NavMenu />
        <main className="page-container researchers-page-container">
            <h1>Researchers</h1>
            <p>Click on a profile picture to view details</p>

            {researchers.length === 0 ? (
                <p>No researchers found</p>
            ) : (
                <div>
                    {researchers.map(r => (
                        <div key={r._id} className="researcher-icons">
                            <Link to={`/researcher/${r._id}`}>
                                <img src={`${import.meta.env.VITE_API_URL}${r.profilePicFilename}`} alt={r.username} className="researcher-profile-pic" />
                                <h2>{r.username}</h2>
                            </Link>
                            <p>{r.title}</p>
                        </div>
                    ))}
                </div>
            )}
        </main>
        </div>
    );
}