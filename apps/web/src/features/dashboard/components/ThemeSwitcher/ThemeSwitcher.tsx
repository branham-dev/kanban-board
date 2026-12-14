import styles from './ThemeSwitcher.module.scss';
import LightTheme from '@/assets/icon-light-theme.svg';
import DarkTheme from '@/assets/icon-dark-theme.svg';
import clsx from 'clsx';
import { useTheme } from '@/app/providers/theme/useTheme';

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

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
