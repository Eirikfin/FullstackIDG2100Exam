import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { userService } from '@/services';
import QuizCard from "./components/QuizCard/QuizCard";
import styles from './DashboardPage.module.scss';
import UserArtifacts from "./components/userArtifacts/userArtifacts";
import { useLocation } from "react-router-dom";

const DashboardPage = () => {
    const { accessToken } = useAuth();
    const [quizzes, setQuizzes] = useState([]);
    const location = useLocation();
    const showFiles = location.hash === "#files";

    useEffect(() => {
        const getQuizzes = async () => {
            try {
                const res = await userService.getOwnQuizzes(accessToken);
                setQuizzes(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        getQuizzes();
    }, [accessToken]);

    const handleDelete = (deletedQuizId) => {
        setQuizzes(prev => prev.filter(q => q._id !== deletedQuizId));
    };

    return (
        <div>
            {!showFiles && (
                <section className={styles.cont}>
                    {quizzes.map(quiz => (
                        <QuizCard key={quiz._id} quiz={quiz} onDelete={handleDelete} />
                    ))}
                </section>
            )}

            {showFiles && (
                <section className={styles.cont}>
                    <h2 className="title">Artifacts</h2>
                    <UserArtifacts accessToken={accessToken} />
                </section>
            )}
        </div>
    );
};

export default DashboardPage;
