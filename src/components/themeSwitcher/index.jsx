import styles from "./styles.module.css";

function ThemeSwitcher({ toggleTheme }) {
  return (
    <button className={styles.button} onClick={toggleTheme}>
      Switch <br /> Theme
    </button>
  );
}

export default ThemeSwitcher;
