import { useState } from "react";
import Button from "./Button";
import styles from "./ShareBar.module.css";

const ShareBar = ({ mensaje }) => {
  const [aviso, setAviso] = useState("");

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setAviso("Enlace copiado");
    } catch {
      setAviso("No se pudo copiar el enlace");
    }
  };

  const compartir = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url: window.location.href });
        setAviso("Gracias por compartir");
      } catch {
        setAviso("Compartir cancelado");
      }
    } else {
      copiar();
    }
  };

  return (
    <section className={styles.barra} aria-label="Compartir">
      <p className={styles.mensaje}>{mensaje}</p>
      <div className={styles.acciones}>
        <Button onClick={compartir}>Compartir</Button>
        <Button variante="secundario" onClick={copiar}>
          Copiar URL
        </Button>
      </div>
      <p className={styles.aviso} aria-live="polite">
        {aviso}
      </p>
    </section>
  );
};

export default ShareBar;
