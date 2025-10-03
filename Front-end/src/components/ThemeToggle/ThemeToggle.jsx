// Taken from Oblig 3 VulcanicLogic / Adrian
import useTheme from '../../hooks/useTheme';
import styles from './ThemeToggle.module.scss';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggle}
      className={styles.thumb}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span
        className={`${styles.circle} ${isDark ? styles.shifted : styles.default
          }`}
      />
    </button>
  );
}