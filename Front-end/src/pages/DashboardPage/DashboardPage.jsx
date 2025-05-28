import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { userService } from '@/services';
import QuizCard from "./components/QuizCard/QuizCard";
import styles from './DashboardPage.module.scss';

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
        <section className={styles.cont}>
            {quizzes && quizzes.map((quiz) => {
                    return <QuizCard key={quiz._id} quiz={quiz} onDelete={handleDelete}/>
                })
            }
        </section>
    )
}

export default DashboardPage;