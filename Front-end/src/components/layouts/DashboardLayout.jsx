import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import DashboardMenu from '../DashboardMenu/DashboardMenu';
import styles from './Layout.module.scss';

const BaseLayout = () => {
    return (
        <>
            <Header />
            <main>
            <div className={styles.cont}>
                <DashboardMenu />
                <div className={styles.admin__cont}>
                    <h1 className="title">Dashboard</h1>
                    <Outlet />
                </div>
            </div>
            </main>
            <Footer />
        </>
    );
};

export default BaseLayout;
