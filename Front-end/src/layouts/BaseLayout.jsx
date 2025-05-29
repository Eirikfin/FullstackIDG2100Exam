import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import styles from './Layout.module.scss';
import clsx from 'clsx';

const BaseLayout = ({ isHomePage = false, variant = '' }) => {
    return (
        <>
            <Header variant={variant} />
            <main className={clsx(styles.cont, { [styles.padding]: !isHomePage })}>
                <Outlet />
            </main>
            <Footer />
        </>
    );
};

export default BaseLayout;
