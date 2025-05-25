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
                console.log(quizzes);
            } catch (err) {
                console.error(err);
            }
        }

        getQuizzes()
    }, [accessToken]);

    return (
        <section className={styles.cont}>
            {quizzes && quizzes.map((quiz) => {
                    return <QuizCard quiz={quiz} />
                })
            }
        </section>
    )
}

export default DashboardPage;