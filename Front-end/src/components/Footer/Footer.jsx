// copied from Christine (Oblig 2)
import { useEffect, useState } from 'react';
import styles from './Footer.module.scss';
// - a minimalistic, unobtrusive footer with brief info about the quiz and its authors is always visible at the bottom
// - Footer. Contains info about the site and quiz authors, and site purposes.

const Footer = ({ title, author }) => {
    const [researchers, setResearchers] = useState([]);

    useEffect(() => {
        const apiUrl = import.meta.env.VITE_API_URL + '/api/v1/researchers';
        fetch(apiUrl)
            .then(res => res.json())
            .then(data => setResearchers(data.researchers || []))
            .catch(() => setResearchers([]));
    }, []);

    return (
        <footer className={styles.cont}>
            {title && author && (<span className={styles.info}>{title} by {author}</span>)}
            {researchers.length > 0 && (
                <span className={styles.info}>
                    Contributors: {researchers.map(r => `${r.firstname} ${r.lastname}`).join(', ')}
                </span>
            )}
            <span className={styles.info}>© 2025 Perceptix | Raising AI-awareness with quizzes</span>
        </footer>
    );
};

export default Footer;