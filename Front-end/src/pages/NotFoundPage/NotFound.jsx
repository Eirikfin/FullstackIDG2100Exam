import styles from './NotFound.module.scss';
import { Link } from 'react-router-dom';

export default function NotFound() {

    return (
        <div className={styles.wrapper}>
            <h1 className="title">404 - Not found</h1>
            <p className={styles.text}>Sorry, we couldn't find the page you're looking for.</p>
            <p className={styles.text}>
                Maybe try going back to the{' '}
                <Link to="/" className={styles.link}>homepage</Link>?
            </p>
        </div>
    )
}
