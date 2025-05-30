// taken from Christine (oblig 3)
import { Link, useNavigate } from 'react-router-dom';
import styles from './QuizCard.module.scss'
import clsx from 'clsx';

const QuizCard = ({ quiz, variant }) => {
    const navigate = useNavigate();

    console.log(quiz);

    const handleCardClick = () => {
        navigate(`/quizzes/${quiz._id}`, { state: { quiz } });
    };
    // stop propagation when clicking on profile link vs. quiz card
    const handleProfileClick = (e) => {
        e.stopPropagation();
        navigate(`/researcher/${quiz.researcherId}`);
    }

    // const thumbnailUrl = `${import.meta.env.VITE_IMG_URL}/thumbnails/${quiz.thumbnail}`;
    // wait on adrian
    const thumbnailUrl = '';
    return (
        <section onClick={(e) => handleCardClick(e)} className={styles.cont}>
            { quiz.thumbnail ?
                <img src={thumbnailUrl} className={styles.thumbnail}></img> :
                <div className={styles.thumbnail}></div>
            }
            <div className={styles.info}>
                <div className={styles.headline}>
                    <h2 className={styles.title}>{ quiz.cover.title }</h2>
                    <p>{quiz.cover.description}</p>
                </div>
                { variant !== "researcher" && (
                <div className={styles.row}>
                    <span className={styles.small}>By:</span>
                    {quiz.user && <div onClick={(e) => handleProfileClick(e)} className={clsx(styles.link, styles.small)}>
                         { quiz.user.firstName } { quiz.user.lastname }
                    </div> }
                </div>)}
                <div className={styles.row}>
                    <span className={styles.small}>Participants: { quiz.responseCount}</span>
                </div>
            </div>
        </section>
    )
}

export default QuizCard;