import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
    const router = useRouter();

    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>
                <Link href="/">MyPortfolio</Link>
            </div>
            <ul className={styles.navLinks}>
                <li className={router.pathname === '/' ? styles.active : ''}>
                    <Link href="/">Home</Link>
                </li>
                <li className={router.pathname === '/about' ? styles.active : ''}>
                    <Link href="/about">About</Link>
                </li>
                <li className={router.pathname === '/projects' ? styles.active : ''}>
                    <Link href="/projects">Projects</Link>
                </li>
                <li className={router.pathname === '/contact' ? styles.active : ''}>
                    <Link href="/contact">Contact</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;