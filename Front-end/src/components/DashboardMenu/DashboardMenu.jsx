import { Link, useLocation } from 'react-router-dom';
import Logo from '../Logo/Logo';
import styles from './DashboardMenu.module.scss'
import clsx from 'clsx';

const DashboardMenu = ({ role }) => {
    // get current url location to see which nav item should have 'active' styling
    const location = useLocation();

    const dashboardItemsArr = [
        { label: 'Create quiz', to: '/editor/quiz/new', icon: <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className={styles.svg}><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg> },
        { label: 'Dashboard', to: '/dashboard', icon: <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className={styles.svg}><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h240v-560H200v560Zm320 0h240v-280H520v280Zm0-360h240v-200H520v200Z"/></svg> },
        { label: 'Files', to: '/dashboard#files', icon: <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className={styles.svg}><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h240l80 80h320q33 0 56.5 23.5T880-640H447l-80-80H160v480l96-320h684L837-217q-8 26-29.5 41.5T760-160H160Zm84-80h516l72-240H316l-72 240Zm0 0 72-240-72 240Zm-84-400v-80 80Z"/></svg> },
        { label: 'Settings', to: '/settings', icon: <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className={styles.svg}><path d="m370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t-24 12L590-80H370Zm70-80h79l14-106q31-8 57.5-23.5T639-327l99 41 39-68-86-65q5-14 7-29.5t2-31.5q0-16-2-31.5t-7-29.5l86-65-39-68-99 42q-22-23-48.5-38.5T533-694l-13-106h-79l-14 106q-31 8-57.5 23.5T321-633l-99-41-39 68 86 64q-5 15-7 30t-2 32q0 16 2 31t7 30l-86 65 39 68 99-42q22 23 48.5 38.5T427-266l13 106Zm42-180q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Zm-2-140Z"/></svg> }
    ];

    // filter all items except 'Dashboard' item if 'admin' role
    const filteredItems = role === 'admin' 
    ? dashboardItemsArr.filter(item => item.label == 'Dashboard') 
    : dashboardItemsArr;

    return (
        <aside className={styles.aside}>
            <Logo className={styles.logo} />
            <ul className={styles.list}>
                { filteredItems.map((item) => <li key={item.label} className={styles.item}>
                    <Link
                        to={item.to}
                        className={clsx(
                            styles.link,
                            {
                            [styles.link__active]:
                                location.pathname + location.hash === item.to
                            }
                        )}
                    >
                        {item.icon} {item.label}
                    </Link>
                </li>)}
            </ul>
        </aside>
    )
}

export default DashboardMenu;