import { Link } from "react-router-dom";
import { formatDate } from "@/utils/dateFormatter";
import styles from "./QuizCard.module.scss";

const QuizCard = ({ quiz }) => {
    // path to cover image
    const imgUrl = `${import.meta.env.VITE_API_URL}/${quiz.cover.img.path}`;

    // the conditional checks are temp in case some quizzes arent fitting the updated schema
    return (
        <Link to={`/quiz/${quiz._id}/edit`} className={styles.card}>
            <div className={styles.img}>
                {imgUrl && <img src={imgUrl} alt={quiz.cover.img.name} />}
            </div>
            <div className={styles.info}>
                <span className={styles.title}>{quiz.cover.title}</span>
                <span className={styles.date}>Updated { quiz.updatedAt && formatDate(quiz.updatedAt) }</span>
                <div className={styles.label}>
                    {quiz.status && quiz.status}
                </div>
            </div>
        </Link>
    )
};

export default QuizCard;