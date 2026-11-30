import styles from './ThemeSwitcher.module.scss';
import LightTheme from '@/assets/icon-light-theme.svg';
import DarkTheme from '@/assets/icon-dark-theme.svg';
import { useState } from 'react';
import clsx from 'clsx';

const ThemeSwitcher = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      className={clsx(styles.themeSwitcher, isDark && styles.active)}
    >
      <img src={LightTheme} alt="Light" />
      <div className={styles.switcher}>
        <span className={styles.toggle}></span>
      </div>
      <img src={DarkTheme} alt="Dark" />
    </button>
  );
};

export default ThemeSwitcher;
