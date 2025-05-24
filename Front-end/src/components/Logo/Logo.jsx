import { Link } from 'react-router-dom';
import styles from './Logo.module.scss';
import clsx from 'clsx';

const Logo = ({ className = '' }) => (
	<Link to="/" className={clsx(styles.logo, className)}>
	  Perceptix
	</Link>
  );

export default Logo;




