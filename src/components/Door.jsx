import styles from "./Door.module.css";

const Door = ({ puerta, abierta, onAbrir }) => {
  const numero = String(puerta.dia).padStart(2, "0");

  return (
    <button
      type="button"
      className={`${styles.puerta} ${abierta ? styles.abierta : ""}`}
      onClick={() => onAbrir(puerta.id)}
    >
      <span className={styles.numero}>{numero}</span>
      <span className={styles.recompensa}>{puerta.recompensa}</span>
      <span className={styles.accion}>{abierta ? "Abierta" : "Abrir puerta"}</span>
    </button>
  );
};

export default Door;
