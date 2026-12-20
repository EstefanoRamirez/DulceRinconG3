import Button from "./Button";
import styles from "./Resumen.module.css";

const Resumen = ({ puertas, abiertas, onReiniciar }) => {
  const abiertasLista = puertas.filter((puerta) => abiertas.includes(puerta.id));

  return (
    <div className={styles.resumen}>
      <p className={styles.contador} aria-live="polite">
        Has abierto {abiertasLista.length} de {puertas.length} puertas
      </p>
      {abiertasLista.length > 0 ? (
        <>
          <ul className={styles.lista}>
            {abiertasLista.map((puerta) => (
              <li key={puerta.id} className={styles.item}>
                <span className={styles.dia}>Día {puerta.dia}</span>
                <span>{puerta.recompensa}</span>
              </li>
            ))}
          </ul>
          <Button variante="secundario" onClick={onReiniciar}>
            Cerrar todas las puertas
          </Button>
        </>
      ) : (
        <p className={styles.vacio}>Aún no abres ninguna puerta.</p>
      )}
    </div>
  );
};

export default Resumen;
