import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { userService } from '@/services';
import QuizCard from "./components/QuizCard/QuizCard";
import Button from '@/components/Button/Button';
import LoadingSpinner from '@/components/LoadingSpinner';
import styles from './DashboardPage.module.scss';
import UserArtifacts from "./components/userArtifacts/userArtifacts";
import { useLocation } from "react-router-dom";

const statuses = ['All', 'Published', 'Draft', 'Closed'];

const DashboardPage = () => {
    const { accessToken } = useAuth();
    const [quizzes, setQuizzes] = useState([]);
    const location = useLocation();
    const showFiles = location.hash === "#files";
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const limit = 16;
    const [selectedStatus, setSelectedStatus] = useState('All');

    useEffect(() => {
        if (!accessToken) return;

        const getQuizzes = async () => {
            try {
                setLoading(true);

                const query = {
                    page,
                    limit,
                };

                if (selectedStatus !== 'All') {
                    query.status = selectedStatus.toLowerCase();
                }

                const res = await userService.getOwnQuizzes(accessToken, query);

                setQuizzes(res.data);
                setTotalPages(res.totalPages || 1);
            } catch (err) {
                console.error(err);
                setQuizzes([]);
                setTotalPages(1);
            } finally {
                setLoading(false);
            }
        };

        getQuizzes();
    }, [accessToken, page, selectedStatus]);

    const handleDelete = (deletedQuizId) => {
        setQuizzes(prev => prev.filter(q => q._id !== deletedQuizId));
    };

    const handleStatusChange = (status) => {
        setSelectedStatus(status);
        setPage(1);
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div className={styles.wrapper}>
            {!showFiles && (
                <div className={styles.row}>
                    <div className={styles.col}>
                        <section className={styles.cont}>
                            {quizzes.length === 0 ? (
                                <p>
                                    {selectedStatus === 'All'
                                        ? 'No quizzes.'
                                        : `No '${selectedStatus.toLowerCase()}' quizzes.`}
                                </p>
                            ) : (
                                quizzes.map(quiz => (
                                    <QuizCard key={quiz._id} quiz={quiz} onDelete={handleDelete} />
                                ))
                            )}
                        </section>

                        <div className={styles.pagination}>
                            <Button
                                disabled={page === 1}
                                onClick={() => setPage(p => p - 1)}
                                title="prev"
                                style="square"
                                size="small"
                            />
                            <span>Page {page} of {totalPages}</span>
                            <Button
                                disabled={page === totalPages}
                                onClick={() => setPage(p => p + 1)}
                                title="next"
                                style="square"
                                size="small"
                                variant="border"
                            />
                        </div>
                    </div>
                    <div className={styles.label__cont}>
                        <label htmlFor="filter-status" className={styles.label}>
                            Filter by:
                        </label>
                        <select
                            id="filter-status"
                            className={styles.select}
                            value={selectedStatus}
                            onChange={e => handleStatusChange(e.target.value)}
                        >
                            {statuses.map(status => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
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
