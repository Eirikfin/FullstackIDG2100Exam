import styles from './QuizEditorMenu.module.scss';
import { Link } from 'react-router-dom';

const QuizEditorMenu = () => {
    return (
        <aside className={styles.cont}>
            <Link to="/quiz/new" className={styles.item}>
                Quiz Cover
            </Link>
            <Link to="/new-quiz/:id/quizzes" className={styles.item}>
                Questions
            </Link>
        </aside>
    )
}

export default QuizEditorMenu;