// copied from Christine (Oblig 2)
import styles from './Footer.module.scss'

// - a minimalistic, unobtrusive footer with brief info about the quiz and its authors is always visible at the bottom
// - Footer. Contains info about the site and quiz authors, and site purposes.

const Footer = ({ title, author }) => {
    return (
        <footer className={styles.cont}>
            {title && author && (<span className={styles.info}>{title} by {author}</span>)}
            <span className={styles.info}>© 2025 Perceptix | Raising awareness with quizzes to spot human vs AI-generated content.</span>
        </footer>
    )
}

export default Footer;
