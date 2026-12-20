import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <a className={styles.marca} href="/">
        Dulce Rincón
      </a>
      <p className={styles.eslogan}>Pastelería artesanal</p>
      <p className={styles.lema}>Hecho con amor · Navidad 2026</p>
    </header>
  );
};

export default Header;
