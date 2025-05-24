import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import DashboardMenu from '../components/DashboardMenu/DashboardMenu';
import styles from './Layout.module.scss';

const DashboardLayout = ({ children }) => {
    return (
        <div className={styles.layout}>
            <DashboardMenu />
            <div className={styles.col}>
                <Header />
                <main>
                    <div className={styles.cont}>
                        <div className={styles.admin__cont}>
                            <h1 className="title">Dashboard</h1>
                            { children }
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
