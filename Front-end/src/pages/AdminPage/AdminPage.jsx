import { useEffect, useState } from "react";
import { useAuth } from '@/hooks/useAuth';
import { quizService, visitService, requestLogService } from '@/services';
import styles from './AdminPage.module.scss';
import AdminTable from "./components/AdminTable/AdminTable";

const AdminPage = () => {
    const { accessToken } = useAuth();
    const [totalQuizzes, setTotalQuizzes] = useState(0);
    const [quizzesLastWeek, setQuizzesLastWeek] = useState(0);
    const [weeklyVisitors, setWeeklyVisitors] = useState(0);
    const [dailyApiRequests, setDailyApiRequests] = useState([]);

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
        const getDailyApiRequests = async () => {
            try {
                const res = await requestLogService.getRequestMetrics(accessToken);
                setDailyApiRequests(res.data);
            } catch (err) {
                console.log(err)
            }
        }

        getTotalQuizzes();
        getWeeklyVisitors();
        getDailyApiRequests();        
    }, [accessToken]);

    return <>
        <div className={styles.cards}>
            <div className={styles.card}>
                <h2 className={styles.card__title}>Average daily visitors past week</h2>
                <span className={styles.stats}>{ (weeklyVisitors / 7).toFixed(1) }</span>
            </div>
            <div className={styles.card}>
                <h2 className={styles.card__title}>Total quizzes</h2>
                <span className={styles.stats}>{ totalQuizzes }</span>
            </div>
            <div className={styles.card}>
                <h2 className={styles.card__title}>Past week quizzes</h2>
                <span className={styles.stats}>{ quizzesLastWeek }</span>
            </div>
            <div className={styles.card}>
                <h2 className={styles.card__title}>Requests per hour (today)</h2>
                {dailyApiRequests.map((entry, i) => (
                <div key={i} className={styles.stats}>
                    <span className={styles.hour}>
                        {new Date(entry.hour).getHours()}:00
                    </span>
                    {' — '}
                    <span className={styles.count}>
                        {entry.count} requests
                    </span>
                </div>
                ))}
            </div>
        </div>
        <h1 className="title">User Management</h1>
        <AdminTable accessToken={accessToken}/>
    </>
}

export default AdminPage;