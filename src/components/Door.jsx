import styles from "./Door.module.css";

const Door = ({ puerta, abierta, onAbrir }) => {
  const numero = String(puerta.dia).padStart(2, "0");
  const idDescripcion = `descripcion-puerta-${puerta.id}`;

  return (
    <button
      type="button"
      className={`${styles.puerta} ${abierta ? styles.abierta : ""}`}
      aria-describedby={idDescripcion}
      onClick={() => onAbrir(puerta.id)}
    >
      <span className={styles.numero}>{numero}</span>
      <span className={styles.recompensa}>{puerta.recompensa}</span>
      <span className={styles.accion}>{abierta ? "Abierta" : "Abrir puerta"}</span>
      <span id={idDescripcion} className={styles.oculto}>
        Día {puerta.dia}: {puerta.titulo}
      </span>
    </button>
  );
};

export default Door;
