import { Link } from 'react-router-dom';
import styles from './UnauthorizedPage.module.scss';

const UnauthorizedPage = () => {
    return (
        <div className={styles.wrapper}>
            <h1 className="title">401 - Unauthorized</h1>
            <p className={styles.text}>You do not have permission to access this page.</p>
        </div>
    );
};

export default UnauthorizedPage;
