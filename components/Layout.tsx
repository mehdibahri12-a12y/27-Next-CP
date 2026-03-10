import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import styles from '../styles/Layout.module.css';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
    return (
        <div className={styles.container}>
            <Navbar />
            <main className={styles.main}>{children}</main>
            <Footer />
        </div>
    );
};

export default Layout;