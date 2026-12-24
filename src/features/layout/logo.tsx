import styles from "./logo.module.css";

export default function Logo() {
  return (
    <span className={styles.logo} role="img" aria-label="Abdul Rahuman M">
      <img className={styles.light} src="/logo.png" alt="" />
      <img className={styles.dark} src="/logo-dark.png" alt="" />
    </span>
  );
}
