import Door from "./Door";
import styles from "./AdventGrid.module.css";

const AdventGrid = ({ puertas, abiertas, onAbrir }) => {
  if (puertas.length === 0) {
    return <p className={styles.vacio}>Sin resultados para este filtro.</p>;
  }

  return (
    <div className={styles.rejilla}>
      {puertas.map((puerta) => (
        <div key={puerta.id} className={styles.celda}>
          <Door
            puerta={puerta}
            abierta={abiertas.includes(puerta.id)}
            onAbrir={onAbrir}
          />
        </div>
      ))}
    </div>
  );
};

export default AdventGrid;
