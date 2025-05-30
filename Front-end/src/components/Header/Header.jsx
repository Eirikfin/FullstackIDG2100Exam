import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { authService } from '@/services';
import Logo from '../Logo/Logo';
import NavMenu from '../NavMenu/NavMenu';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import Button from '../Button/Button';
import styles from './Header.module.scss'

const Header = ({ variant }) => {
	const location = useLocation();
	const navigate = useNavigate();

	const { user, setUser, setAccessToken } = useAuth();

	// check if current path is at `/dashboard`
	const isDashboard = location.pathname === '/dashboard' || location.pathname === '/settings';

	// logout account by removing token and redirect them to home page
	const handleLogout = async () => {
		const logout = await authService.deleteSession();

		// set access token and on client-side to null as well to avoid persiting state
		setAccessToken(null);
		setUser(null);
		if (logout) navigate('/');
	}

	const isQuizEditor = (variant === 'quizEditor');
	const userRole = user ? user.role : '';

	return (
		<header className={styles.cont}>
			<div className={styles.right}>
				{!isDashboard && <Logo  link={isQuizEditor ? '/dashboard' : '/'} />}
				{variant !== "quiz" && !isDashboard && <NavMenu isQuizEditor={isQuizEditor} role={userRole}/>}
			</div>
	
			<div className={styles.row}>
				{variant !== "quizEditor" && (
					user ? (
						<>
							<span>Hello, <span>{user.firstname}</span></span>
							<Button onClick={handleLogout} title="Logout" style="square" size="small" />
						</>
					) : (
						<Button onClick={() => navigate('/login')} title="Login" style="square" size="small" />
					)
				)}
				<ThemeToggle />
			</div>
		</header>
	);	
}

export default Header;