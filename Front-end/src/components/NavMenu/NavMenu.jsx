// taken from oblig 3 ch
import { Link, useLocation } from 'react-router-dom';
import styles from './NavMenu.module.scss'
import clsx from 'clsx';

const NavMenu = () => {
    // get current url location to see which nav item should have 'active' styling
    const location = useLocation();

    const navItemsArr = [
        { label: 'Home', to: '/' },
        { label: 'Quizzes', to: '/quizzes' },
        { label: 'Contributors', to: '/contributors' },
        { label: 'For Researchers', to: '/dashboard' }
    ];

    return (
        <ul className={styles.list}>
            { navItemsArr.map((item) => <li key={item.label} className={clsx(styles.item, {[styles.item__active]: location.pathname === item.to})}>
                    <Link to={item.to} className={styles.link}>
                        {item.label}
                    </Link>
            </li>)}
        </ul>
    )
}

export default NavMenu;