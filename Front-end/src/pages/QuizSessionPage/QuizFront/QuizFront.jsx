import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { QuizContext } from "@/context/QuizContext";
import Button from "@/components/Button/Button";
import getDeviceType from "@/utils/deviceType";
import LoadingSpinner from "@/components/LoadingSpinner";
import styles from './quizFront.module.scss';

const apiUrl = import.meta.env.VITE_API_URL;

export default function QuizFront() {
    const quiz = useContext(QuizContext);
    const navigate = useNavigate();
    const { quizId } = useParams();
    
    const [error, setError] = useState("");
    const [terms, setTerms] = useState(false);
    const [loading, setLoading] = useState(false);
 
    //start a user session and reroute to first question:
    const handleStartQuiz = async () => {
        setError("");
        setLoading(true);
        try {
            const payload = {
                quizId: quizId,
                startTime: Date.now(),
                status: "active",
                deviceType: getDeviceType()
            };

            const response = await fetch(`${apiUrl}/api/v1/session/new`, {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to start session");
                throw new Error(data.error || "Failed to start session");
            }
            navigate(`session/${data._id}/question/1`);
        } catch(err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const thumbnailUrl = `${apiUrl}/${quiz?.cover?.img?.path}`;

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div className={styles.cont}>
            <div className={styles.item}>
                {quiz?.cover?.img?.path
                    ? <img 
                        src={thumbnailUrl} 
                        alt={quiz.cover.title || "Quiz thumbnail"} 
                        onError={e => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/carlos.jpg";
                        }}
                    />
                    : <div className={styles.thumbnail}></div>
                }
            </div>
            <div className={styles.item}>
                <div className={styles.info}>
                    <h1 className={styles.title}>{quiz?.cover?.title}</h1>
                    <p>{quiz?.cover?.description}</p>
                    <label className={styles.terms}>
                        By clicking 'Start', you agree that your data may be used for academic research.
                        No personal data will be collected.
                        <input
                            id="terms-checkbox"
                            type="checkbox"
                            className={styles.checkbox}
                            checked={terms}
                            onChange={(e) => setTerms(e.target.checked)}
                        />
                    </label>
                    {error && <p className={styles.error}>{error}</p>}
                </div>
                <Button onClick={handleStartQuiz} title="Start" disabled={!terms || loading} />
            </div>
        </div>
    );
}
