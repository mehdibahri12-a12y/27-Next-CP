import Image from 'next/image';
import styles from '../styles/ProjectCard.module.css';

interface ProjectCardProps {
    title: string;
    description: string;
    image: string;
    tech: string[];
    link: string;
}

const ProjectCard = ({ title, description, image, tech, link }: ProjectCardProps) => {
    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <Image
                    src={image}
                    alt={title}
                    width={300}
                    height={200}
                    className={styles.image}
                />
            </div>
            <div className={styles.content}>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className={styles.techStack}>
                    {tech.map((item, index) => (
                        <span key={index} className={styles.tech}>{item}</span>
                    ))}
                </div>
                <a href={link} target="_blank" rel="noopener noreferrer" className={styles.button}>
                    View Project
                </a>
            </div>
        </div>
    );
};

export default ProjectCard;