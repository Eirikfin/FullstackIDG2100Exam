import { useEffect } from "react";
import DashboardMenu from '@/components/DashboardMenu/DashboardMenu';
import styles from './AdminPage.module.scss';

const AdminPage = () => {
    useEffect(() => {
        // fetch users
    }, []);

    return <div className={styles.cont}>
    <DashboardMenu />
    <div>
        <h1>Admin dashboard</h1>
        <div>
            <h2>Daily number of unique visitors</h2>
            For the week
        </div>
        <div>
            <h2>Total quizzes</h2>
            Created and published quizzes
        </div>
        <div>
            <h2>Last week quizzes</h2>
            Created and published quizzes
        </div>
        <div>
            <h2>Load info here</h2>
            platform load info (per-hour breakdown of numbers of requests to the backend)
        </div>
    </div>
    {/* functionality to search for, view, and ban user accounts. */}
        {/* something.map((user) => <UserItem props here>) */}
    </div>
}

export default AdminPage;