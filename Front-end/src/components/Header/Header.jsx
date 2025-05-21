import { Link, useNavigate } from 'react-router-dom';
import Logo from '../Logo/Logo';
import NavMenu from '../NavMenu/NavMenu';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import styles from './Header.module.scss'

const Header = ({ variant }) => {
  const navigate = useNavigate();
  
  return (
    <header className={styles.cont}>
      <Link to="/" className={styles.logo}>
        {/* <Logo /> */}
        Perceptix
      </Link>
        {variant !== "quiz" && (
          <div className={styles.menu}>
            <NavMenu />
          </div>      
                )}
          <div className={styles.row}>
            <button onClick={() => navigate('/login')}>Login</button>
            <ThemeToggle />
          </div>
        </header>
  )
}

export default Header;