import styles from "./Seccion.module.css";

const Seccion = ({ titulo, children }) => {
  return (
    <section className={styles.seccion} aria-labelledby="titulo-seccion">
      <h2 id="titulo-seccion" className={styles.titulo}>
        {titulo}
      </h2>
      {children}
    </section>
  );
};

export default Seccion;
