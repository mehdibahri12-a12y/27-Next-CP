import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Layout from '../components/Layout';
import styles from '../styles/Home.module.css';

const Home: NextPage = () => {
    return (
        <Layout>
            <Head>
                <title>Home - My Portfolio</title>
                <meta name="description" content="Welcome to my portfolio website" />
            </Head>

            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.title}>Hi, I'm John Doe</h1>
                    <p className={styles.subtitle}>Full Stack Developer & UI/UX Enthusiast</p>
                    <div className={styles.ctaButtons}>
                        <a href="/projects" className={styles.primaryBtn}>View My Work</a>
                        <a href="/contact" className={styles.secondaryBtn}>Contact Me</a>
                    </div>
                </div>
                <div className={styles.heroImage}>
                    <Image
                        src="/images/profile.jpg"
                        alt="Profile Picture"
                        width={400}
                        height={400}
                        className={styles.profileImage}
                    />
                </div>
            </section>

            <section className={styles.featured}>
                <h2>Featured Skills</h2>
                <div className={styles.skillsGrid}>
                    {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'MongoDB'].map((skill) => (
                        <div key={skill} className={styles.skillCard}>
                            {skill}
                        </div>
                    ))}
                </div>
            </section>
        </Layout>
    );
};

export default Home;