// copied from Christine (Oblig 3)

import { useState, useEffect } from "react";
import styles from './ThemeToggle.module.scss';

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDarkMode);
  }, [isDarkMode]);

  return (
    <div className={styles.thumb} onClick={toggleTheme}>
      <div className={`${styles.circle} ${isDarkMode ? styles.shifted : styles.default}`} />
    </div>
  );
};

export default ThemeToggle;
