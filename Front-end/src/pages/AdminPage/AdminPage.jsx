import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import { useAuth } from '@/hooks/useAuth';
import { quizService, visitService, requestLogService } from '@/services';
import styles from './AdminPage.module.scss';
import clsx from "clsx";
import AdminTable from "./components/AdminTable/AdminTable";

const AdminPage = () => {
    const { accessToken } = useAuth();
    const [totalQuizzes, setTotalQuizzes] = useState(0);
    const [quizzesLastWeek, setQuizzesLastWeek] = useState(0);
    const [weeklyVisitors, setWeeklyVisitors] = useState(0);
    const [dailyApiRequests, setDailyApiRequests] = useState([]);

    useEffect(() => {
        const getTotalQuizzes = async () => {
            try {
                const res = await quizService.getQuizzesCount(accessToken);
                setTotalQuizzes(res.totalQuizzes);
                setQuizzesLastWeek(res.quizzesLastWeek);
            } catch (err) {
                console.error(err);
            }
        }
    
        const getWeeklyVisitors = async () => {
            try {
                const res = await visitService.getWeeklyVisitors(accessToken);
                setWeeklyVisitors(res.data);
            } catch (err) {
                console.error(err);
            }
        }
    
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
        </div>
        <div className={clsx(styles.card, styles.card__graph)}>
            <h2 className={styles.card__title}>Requests per hour (today)</h2>
            <div style={{ width: '100%', height: 140 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={dailyApiRequests}
                        margin={{ top: 20, right: 30, left: 0, bottom: 0 }} 
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                            dataKey="hour"
                            tickFormatter={(tick) => `${new Date(tick).getHours()}:00`}
                            height={40}
                            tickMargin={10}
                        />
                        <YAxis />
                        <Tooltip
                            labelFormatter={(label) => `${new Date(label).getHours()}:00`}
                            contentStyle={{ 
                                backgroundColor: 'var(--bg-color)', 
                                borderRadius: '0.4rem', 
                                borderColor: 'var(--bg-darker-color)', 
                                color: 'var(--text-color)',
                                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)'
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="count"
                            stroke="var(--accent-color)"
                            strokeWidth={3}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
        <h1 className="title">User Management</h1>
        <AdminTable accessToken={accessToken}/>
    </>
}

export default AdminPage;