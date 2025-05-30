import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { visitService } from '@/services';
import { useQuizzes } from '@/hooks/useQuizzes';
import HeroImage from './components/HeroImage';
import LandingPageCards from './components/LandingPageCards/LandingPageCards';
import Button from '@/components/Button/Button';
import LoadingSpinner from '@/components/LoadingSpinner';
import styles from './HomePage.module.scss';
import clsx from 'clsx';

const HomePage = () => {
	const navigate = useNavigate();

	const { quizzes, loading, error } = useQuizzes({
		published: true,
		sortBy: '-responseCount',
		limit: 5
	})

	const trackVisit = async () => {
		try {
			await visitService.trackVisit();
		} catch (err) {
			console.error(err);
		}
	}

	// track visit everytime someone enters the landing page
	useEffect(() => {
		trackVisit();
	}, [])


  if (loading) return <LoadingSpinner />;
  if (error) return <p className="error">Error: {error}</p>;
  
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
					<Button className={styles.button} onClick={() => navigate('/dashboard')} title="Create a quiz" />
					<Button className={styles.button} onClick={() => navigate('/quizzes')} title="Test yourself" />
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
				<p>Click on a quiz to participate</p>
				{quizzes.map(q => (
					<div className='researcher-quizzes' key={q._id}>
					<Link to={`/quizzes/${q._id}`}>{q.cover.title} ({q.responseCount} participants)</Link>
					</div>
				))}
			</section>
			<section className={styles.section}>
				<h2 className='title'>Our Mission</h2>
				<p className={styles.text}>
					With the rise of AI, this platform aims to serve as a tool
					for researchers and educators to create interactive quizzes that test
					the public's understanding surrounding it. The quizzes are designed to
					challenge users to think critically and identify AI-generated content
					across various media formats like text, images, and audio.
				</p>
				<span className={styles.contact}>Contact us at <span className={styles.email}>perceptixproject@gmail.com</span> for any inquires.</span>
			</section>
		</div>
		</> 
  );
};

export default HomePage;
