import React from 'react';
import styles from './LandingPageCards.module.scss';

const cards = [
    {
        title: 'Explore Top Quizzes',
        info: 'Discover quizzes created to evaluate AI literacy and critical thinking, and compare your results with other people.',
        icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className={styles.icon}><path d="M560-360q17 0 29.5-12.5T602-402q0-17-12.5-29.5T560-444q-17 0-29.5 12.5T518-402q0 17 12.5 29.5T560-360Zm-30-128h60q0-29 6-42.5t28-35.5q30-30 40-48.5t10-43.5q0-45-31.5-73.5T560-760q-41 0-71.5 23T446-676l54 22q9-25 24.5-37.5T560-704q24 0 39 13.5t15 36.5q0 14-8 26.5T578-596q-33 29-40.5 45.5T530-488ZM320-240q-33 0-56.5-23.5T240-320v-480q0-33 23.5-56.5T320-880h480q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H320Zm0-80h480v-480H320v480ZM160-80q-33 0-56.5-23.5T80-160v-560h80v560h560v80H160Zm160-720v480-480Z"/></svg>,
    },
    {
        title: 'Create Your Own Quizzes',
        info: 'Empower your research and teaching by building custom quizzes designed to check AI detection skills across different stimuli.',
        icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className={styles.icon}><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h357l-80 80H200v560h560v-278l80-80v358q0 33-23.5 56.5T760-120H200Zm280-360ZM360-360v-170l367-367q12-12 27-18t30-6q16 0 30.5 6t26.5 18l56 57q11 12 17 26.5t6 29.5q0 15-5.5 29.5T897-728L530-360H360Zm481-424-56-56 56 56ZM440-440h56l232-232-28-28-29-28-231 231v57Zm260-260-29-28 29 28 28 28-28-28Z"/></svg>,
    },
    {
        title: 'Gain Insights with Advanced Analytics',
        info: 'Access detailed quiz analytics to track participant responses, identify trends, and enhance your research outcomes.',
        icon: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className={styles.icon}><path d="m296-80-56-56 276-277 140 140 207-207 57 57-264 263-140-140L296-80Zm-136-40q-33 0-56.5-23.5T80-200v-560q0-33 23.5-56.5T160-840h560q33 0 56.5 23.5T800-760v168H160v472Zm0-552h560v-88H160v88Zm0 0v-88 88Z"/></svg>,
    }
];

const LandingPageCards = () => {
  return (
    <div className={styles.cards}>
        {cards.map((card, index) => (
            <div key={index} className={styles.card}>
                {card.icon}
                <h2 className={styles.title}>{card.title}</h2>
                <p className={styles.text}>{card.info}</p>
            </div>
        ))}
    </div>
  );
};

export default LandingPageCards;
