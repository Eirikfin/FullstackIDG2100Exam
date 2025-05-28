import { Link, useLocation, useParams } from 'react-router-dom';
import styles from './NavMenu.module.scss';
import clsx from 'clsx';

const NavMenu = ({ isQuizEditor = false }) => {
    const location = useLocation();
    const { quizId } = useParams();  // get current quiz id from URL

    const navItemsArr = [
        { label: 'Home', to: '/' },
        { label: 'Quizzes', to: '/quizzes' },
        { label: 'Contributors', to: '/contributors' },
        { label: 'For Researchers', to: '/dashboard' }
    ];

    const isNewQuiz = location.pathname === '/editor/quiz/new';
    const idOrNew = quizId || (isNewQuiz ? 'new' : null);

    const editorItems = [];

    if (idOrNew) {
        editorItems.push({
            label: 'Editor',
            to: idOrNew === 'new' ? '/editor/quiz/new' : `/editor/quiz/${quizId}`
        });
        
        if (idOrNew !== 'new') {
            editorItems.push(
                { label: 'Analytics', to: `/editor/quiz/${quizId}/analytics` },
                { label: 'Details', to: `/editor/quiz/${quizId}/details` }
            );
        }
    }
    
    // render nav array based on isQuizEditor flag
    const itemsToRender = isQuizEditor ? editorItems : navItemsArr;

    return (
        <ul className={styles.list}>
            { itemsToRender.map((item) => <li key={item.label} className={styles.item}>
                    <Link to={item.to} className={clsx(styles.link, styles.item, {[styles.item__active]: location.pathname === item.to})}>
                        {item.label}
                    </Link>
            </li>)}
        </ul>
    )
}

export default NavMenu;