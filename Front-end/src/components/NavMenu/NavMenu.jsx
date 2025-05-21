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
        { label: 'For Researchers', to: '/researchers' }
    ];

    return (
        <ul className={styles.list}>
            { navItemsArr.map((item) => <li key={item.label} className={clsx(styles.item, {[styles.item__focus]: item.label === 'For Educators'})}>
                    <Link to={item.to} className={clsx(styles.link, {[styles.link__active]: location.pathname === item.to})}>
                        {item.label}
                    </Link>
            </li>)}
        </ul>
    )
}

export default NavMenu;