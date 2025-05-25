import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import styles from './Layout.module.scss';

const BaseLayout = () => {
    return (
        <>
            <Header />
            <main className={styles.cont}>
                <Outlet />
            </main>
            <Footer />
        </>
    );
};

export default BaseLayout;
