import styles from "./Header.module.css";

const Header = () => {
  return (
    <div className={styles.header}>
      <div className={styles.marca}>Dulce Rincón</div>
      <p className={styles.eslogan}>Pastelería artesanal</p>
      <p className={styles.lema}>Hecho con amor · Navidad 2026</p>
    </div>
  );
};

export default Header;
