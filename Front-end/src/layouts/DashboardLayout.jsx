import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import DashboardMenu from '../components/DashboardMenu/DashboardMenu';
import styles from './Layout.module.scss';

const DashboardLayout = ({ children, role }) => {
    return (
        <>
            <div className={styles.layout}>
                <DashboardMenu role={role} />
                <div className={styles.col}>
                    <Header />
                    <main>
                        <div className={styles.cont}>
                            <div className={styles.admin__cont}>
                                { children }
                            </div>
                        </div>
                    </main>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default DashboardLayout;
