import styles from '../QuizAnalytics.module.scss';
import { formatMsToMin } from '@/utils/dateFormatter';

const QuestionStatsCard = ({ question }) => {
    const { questionText, totalAnswers, correctAnswer, counts, percentages, averageTime } = question;

return (
    <div className={styles.card}>
        <p className={styles.subtitle}>{totalAnswers} responses</p>
        <h2 className={styles.h2}>{questionText}</h2>
        <p>Average time: {formatMsToMin(averageTime)}</p>

        <div className={styles.bar__chart}>
            {Object.entries(counts).map(([answer]) => {
                const percentage = percentages[answer];
                const isCorrect = answer === correctAnswer;

                return (
                    <div key={answer} className={styles.bar__row}>
                        <div className={`${styles.bar} ${isCorrect ? styles.correct : ''}`}>
                        <div className={styles.fill} style={{ width: `${percentage}%` }} />
                            <span className={styles.bar__label}>{answer}</span>
                            <span className={styles.bar__label}>{isNaN(percentage) ? "N/A" : `${percentage}%`}</span>
                        </div>
                    </div>                      
                );
            })}
            </div>
        </div>
    );
};


export default QuestionStatsCard