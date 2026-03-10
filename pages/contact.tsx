import type { NextPage } from 'next';
import Head from 'next/head';
import { useState } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/Contact.module.css';

const Contact: NextPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission here
        console.log('Form submitted:', formData);
        alert('Message sent! (demo)');
    };

    return (
        <Layout>
            <Head>
                <title>Contact Me - My Portfolio</title>
            </Head>

            <div className={styles.container}>
                <h1 className={styles.title}>Get In Touch</h1>

                <div className={styles.content}>
                    <div className={styles.contactInfo}>
                        <h2>Let's talk!</h2>
                        <p>I'm always open to new opportunities and collaborations.</p>

                        <div className={styles.infoItem}>
                            <h3>Email</h3>
                            <p>john.doe@example.com</p>
                        </div>

                        <div className={styles.infoItem}>
                            <h3>Location</h3>
                            <p>San Francisco, CA</p>
                        </div>

                        <div className={styles.socialLinks}>
                            <a href="https://github.com" target="_blank">GitHub</a>
                            <a href="https://linkedin.com" target="_blank">LinkedIn</a>
                            <a href="https://twitter.com" target="_blank">Twitter</a>
                        </div>
                    </div>

                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </Layout>
    );
};

export default Contact;