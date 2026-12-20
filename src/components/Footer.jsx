import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.marca}>Dulce Rincón</p>
      <div className={styles.textos}>
        <p>Cada día, una sorpresa artesanal te espera en Dulce Rincón.</p>
        <p className={styles.legal}>
          © 2026 Dulce Rincón · Recompensas de ejemplo · Pastelería artesanal
        </p>
      </div>
    </footer>
  );
};

export default Footer;
