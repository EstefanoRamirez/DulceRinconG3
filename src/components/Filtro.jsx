import styles from "./Filtro.module.css";

const Filtro = ({ opciones, activo, onCambiar }) => {
  return (
    <div className={styles.filtro} role="group" aria-label="Filtrar puertas">
      {opciones.map((opcion) => (
        <button
          key={opcion.id}
          type="button"
          className={`${styles.opcion} ${activo === opcion.id ? styles.activa : ""}`}
          onClick={() => onCambiar(opcion.id)}
        >
          {opcion.etiqueta}
        </button>
      ))}
    </div>
  );
};

export default Filtro;
