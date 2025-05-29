import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { userService } from '@/services';
import QuizCard from "./components/QuizCard/QuizCard";
import styles from './DashboardPage.module.scss';
import UserArtifacts from "./components/userArtifacts/userArtifacts";

const DashboardPage = () => {
    const { accessToken } = useAuth();
    const [quizzes, setQuizzes] = useState([]);

    useEffect(() => {
        const getQuizzes = async () => {
            try {
                const res = await userService.getOwnQuizzes(accessToken);
                setQuizzes(res.data);
            } catch (err) {
                console.error(err);
            }
        }

        getQuizzes()
    }, [accessToken]);

    // remove quiz on client-side as well
    const handleDelete = (deletedQuizId) => {
        setQuizzes((prevQuizzes) => prevQuizzes.filter(q => q._id !== deletedQuizId));
    };

    return (
        <div>
        <section className={styles.cont}>
            {quizzes && quizzes.map((quiz) => {
                    return <QuizCard key={quiz._id} quiz={quiz} onDelete={handleDelete}/>
                })
            }
        </section>

        <section className={styles.cont}>
            <h2>Artifacts:</h2>
            <UserArtifacts accessToken={accessToken}/>
        </section>
        </div>
    )
}

export default DashboardPage;