import { useId } from "react";
import styles from "./Seccion.module.css";

const Seccion = ({ titulo, children }) => {
  const idTitulo = useId();

  return (
    <section className={styles.seccion} aria-labelledby={idTitulo}>
      <h2 id={idTitulo} className={styles.titulo}>
        {titulo}
      </h2>
      {children}
    </section>
  );
};

export default Seccion;
