import { useEffect, useRef } from "react";
import Button from "./Button";
import styles from "./DoorModal.module.css";

const DoorModal = ({ puerta, total, imagen, imagenAlt, onCerrar, onAnterior, onSiguiente }) => {
  const botonCerrar = useRef(null);

  useEffect(() => {
    const previo = document.activeElement;
    botonCerrar.current.focus();
    return () => previo?.focus();
  }, []);

  useEffect(() => {
    const alPulsar = (evento) => {
      if (evento.key === "Escape") {
        onCerrar();
      }
    };
    document.addEventListener("keydown", alPulsar);
    return () => document.removeEventListener("keydown", alPulsar);
  }, [onCerrar]);

  return (
    <div
      className={styles.fondo}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) {
          onCerrar();
        }
      }}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal"
      >
        <div className={styles.cabecera}>
          <p className={styles.etiqueta}>Tu sorpresa del día</p>
          <button
            ref={botonCerrar}
            type="button"
            className={styles.cerrar}
            onClick={onCerrar}
          >
            Cerrar <span aria-hidden="true">×</span>
          </button>
        </div>
        <img className={styles.imagen} src={imagen} alt={imagenAlt} />
        <p className={styles.dia}>
          Día {String(puerta.dia).padStart(2, "0")} / {total}
        </p>
        <h2 id="titulo-modal" className={styles.titulo}>
          {puerta.titulo}
        </h2>
        <p className={styles.descripcion}>{puerta.descripcion}</p>
        <p className={styles.nota}>Recompensa de ejemplo · Sin valor comercial</p>
        <div className={styles.navegacion}>
          <Button variante="secundario" onClick={onAnterior}>
            ← Anterior
          </Button>
          <Button onClick={onSiguiente}>Siguiente →</Button>
        </div>
      </div>
    </div>
  );
};

export default DoorModal;
