import { Link, useLocation } from 'react-router-dom';
import styles from './DashboardMenu.module.scss'
import clsx from 'clsx';

const DashboardMenu = () => {
    // get current url location to see which nav item should have 'active' styling
    const location = useLocation();

    const dashboardItemsArr = [
        { label: 'Create quiz', to: '/dashboard/quizzes' },
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'Settings', to: '/' }
    ];

    
    return (
        <ul className={styles.list}>
            { dashboardItemsArr.map((item) => <li key={item.label} className={styles.item}>
                    <Link to={item.to} className={clsx(styles.link, {[styles.link__active]: location.pathname === item.to})}>
                        {item.label}
                    </Link>
            </li>)}
        </ul>
    )
}

export default DashboardMenu;