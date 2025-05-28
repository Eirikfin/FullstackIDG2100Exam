import { useEffect } from 'react';
import { visitService } from '@/services';
import HeroImage from './components/HeroImage';
import LandingPageCards from './components/LandingPageCards/LandingPageCards';
import styles from './HomePage.module.scss';
import clsx from 'clsx';

const HomePage = () => {
	const trackVisit = async () => {
		try {
			await visitService.trackVisit();
		} catch (err) {
			console.error(err);
		}
	}

	useEffect(() => {
		trackVisit();
	}, [])


	return (
		<>
		<section className={styles.hero}>
			<div className={clsx(styles.side, styles.side__left)}>
			<div className={styles.hero__text}>
				<h1 className={styles.hero__headline}>Can you tell the difference between <span className={styles.highlight}>reality</span> and <span className={styles.highlight}>AI</span>?</h1>
				<p className={styles.info}>
				Researchers can build custom quizzes to measure how well people recognize AI-generated content. Interactive challenges let users test their own AI-detection skills in real time.
				</p>
			</div>
				<div className={styles.buttons}>
					<button className={styles.button}>Create a quiz</button>
					<button className={styles.button}>Test yourself</button>
				</div>
			</div>
			<div className={styles.side}>
			<HeroImage className={styles.hero__image}/>
			</div>
		</section>
		<div className={styles.sections}>
			<section className={styles.section__cards}>
				<LandingPageCards />
			</section>
			<section className={styles.section}>
				<h2 className='title'>Top quizzes</h2>

				Insert top quizzes with most answers here...
			</section>
			<section className={styles.section}>
				<div className={styles.statement}>
				<h2 className='title'>Our Mission</h2>
				<p className={styles.text}>
					With the rise of AI, this platform aims to serve as a tool
					for researchers and educators to create interactive quizzes that test
					the public’s understanding surrounding it. The quizzes are designed to
					challenge users to think critically and identify AI-generated content
					across various media formats like text, images, and audio. CONTACT US AT SKIBIDI
				</p>
				</div>
			</section>
		</div>
		</>
  );
};

export default HomePage;
