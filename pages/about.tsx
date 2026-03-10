import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Layout from '../components/Layout';
import styles from '../styles/About.module.css';

const About: NextPage = () => {
    return (
        <Layout>
            <Head>
                <title>About Me - My Portfolio</title>
            </Head>

            <div className={styles.container}>
                <h1 className={styles.title}>About Me</h1>

                <div className={styles.content}>
                    <div className={styles.imageContainer}>
                        <Image
                            src="/images/profile.jpg"
                            alt="Profile"
                            width={300}
                            height={300}
                            className={styles.profileImage}
                        />
                    </div>

                    <div className={styles.bio}>
                        <p>
                            I'm a passionate full-stack developer with 5 years of experience
                            building web applications. I love creating elegant solutions to
                            complex problems and learning new technologies.
                        </p>
                        <p>
                            When I'm not coding, you can find me hiking, reading sci-fi novels,
                            or experimenting with new recipes in the kitchen.
                        </p>

                        <h3>Education</h3>
                        <ul>
                            <li>B.S. in Computer Science - University of Technology (2020)</li>
                            <li>Full Stack Web Development Bootcamp - Coding Academy (2019)</li>
                        </ul>

                        <h3>Experience</h3>
                        <ul>
                            <li>Senior Developer at Tech Corp (2022 - Present)</li>
                            <li>Junior Developer at Startup Inc (2020 - 2022)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default About;