import styles from "./styles.module.css";
import ThemeSwitcher from "../themeSwitcher";

function Header({ theme, toggleTheme }) {
  return (
    <header className={styles.header}>
      <div className={styles.wrapper}>
        <h2>ThemeSwitcher:</h2>
        <ThemeSwitcher toggleTheme={toggleTheme} />
      </div>
    </header>
  );
}

export default Header;
