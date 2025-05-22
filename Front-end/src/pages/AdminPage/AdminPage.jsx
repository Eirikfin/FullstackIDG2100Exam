import { useEffect, useState } from "react";
import { quizService, visitService } from '@/services';
import DashboardMenu from '@/components/DashboardMenu/DashboardMenu';
import styles from './AdminPage.module.scss';
import AdminTable from "./components/AdminTable/AdminTable";

const AdminPage = () => {
    const [totalQuizzes, setTotalQuizzes] = useState(0);
    const [quizzesLastWeek, setQuizzesLastWeek] = useState(0);
    const [weeklyVisitors, setWeeklyVisitors] = useState(0);

    const getTotalQuizzes = async () => {
        try {
            const res = await quizService.getQuizzesCount();
            setTotalQuizzes(res.totalQuizzes);
            setQuizzesLastWeek(res.quizzesLastWeek);
        } catch (err) {
            console.error(err);
        }
    }

    const getWeeklyVisitors = async () => {
        try {
            const res = await visitService.getWeeklyVisitors();
            setWeeklyVisitors(res.data);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        getTotalQuizzes();
        getWeeklyVisitors();
    }, []);

    return <div className={styles.cont}>
        <DashboardMenu />
        <div className={styles.admin__cont}>
            <h1 className="title">Dashboard</h1>
            <div className={styles.cards}>
                <div className={styles.card}>
                    <h2 className={styles.card__title}>Average daily visitors past week</h2>
                    <span className={styles.stats}>{ (weeklyVisitors / 7).toFixed(1) }</span>
                </div>
                <div className={styles.card}>
                    <h2 className={styles.card__title}>Total quizzes</h2>
                    {/* Created and published quizzes */}
                    <span className={styles.stats}>{ totalQuizzes }</span>
                </div>
                <div className={styles.card}>
                    <h2 className={styles.card__title}>Past week quizzes</h2>
                    {/* Created and published quizzes */}
                    <span className={styles.stats}>{ quizzesLastWeek }</span>
                </div>
                <div className={styles.card}>
                    <h2 className={styles.card__title}>Load info here</h2>
                    platform load info (per-hour breakdown of numbers of requests to the backend)
                </div>
            </div>
            <AdminTable />
    </div>
    {/* functionality to search for, view, and ban user accounts. */}
        {/* something.map((user) => <UserItem props here>) */}
    </div>
}

export default AdminPage;