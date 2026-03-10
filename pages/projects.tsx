import type { NextPage } from 'next';
import Head from 'next/head';
import Layout from '../components/Layout';
import ProjectCard from '../components/ProjectCard';
import styles from '../styles/Projects.module.css';

const Projects: NextPage = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'A full-stack e-commerce platform with payment integration',
            image: '/images/project1.jpg',
            tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            link: 'https://github.com'
        },
        {
            title: 'Task Management App',
            description: 'A productivity app for managing daily tasks and projects',
            image: '/images/project2.jpg',
            tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
            link: 'https://github.com'
        },
        {
            title: 'Weather Dashboard',
            description: 'Real-time weather information with interactive maps',
            image: '/images/project3.jpg',
            tech: ['React', 'OpenWeather API', 'Chart.js'],
            link: 'https://github.com'
        },
    ];

    return (
        <Layout>
            <Head>
                <title>My Projects - Portfolio</title>
            </Head>

            <div className={styles.container}>
                <h1 className={styles.title}>My Projects</h1>
                <p className={styles.subtitle}>Here are some of my recent works</p>

                <div className={styles.projectsGrid}>
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Projects;