import React from 'react';
import styles from './LandingPageCards.module.scss';

const cards = [
    {
        title: 'Explore Top Quizzes',
        info: 'Discover quizzes crafted to evaluate AI literacy and critical thinking. Join thousands who are advancing their understanding of AI-generated content.',
        icon: '',
    },
    {
        title: 'Create Your Own Quizzes',
        info: 'Empower your research and teaching by building custom quizzes designed to probe AI detection skills across text, images, video, and audio.',
        icon: '',
    },
    {
        title: 'Gain Insights with Advanced Analytics',
        info: 'Access detailed quiz analytics to track participant responses, identify trends, and enhance your research outcomes.',
        icon: '',
    }
];


const LandingPageCards = () => {
  return (
    <div className={styles.cards}>
        {cards.map((card, index) => (
            <div key={index} className={styles.card}>
                {card.icon && <img src={card.icon} alt="" className={styles.icon} />}
                <h2>{card.title}</h2>
                <p>{card.info}</p>
            </div>
        ))}
    </div>
  );
};

export default LandingPageCards;
