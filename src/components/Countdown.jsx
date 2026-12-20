import { useEffect, useState } from "react";
import styles from "./Countdown.module.css";

const NOCHEBUENA = new Date(2026, 11, 24);
const UN_DIA = 24 * 60 * 60 * 1000;

const calcularDias = () => {
  return Math.max(0, Math.ceil((NOCHEBUENA - new Date()) / UN_DIA));
};

const Countdown = () => {
  const [dias, setDias] = useState(calcularDias);

  useEffect(() => {
    const intervalo = setInterval(() => setDias(calcularDias()), 60000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <section className={styles.contador} aria-label="Cuenta regresiva">
      {dias > 0 ? (
        <p className={styles.texto}>
          Faltan <strong className={styles.numero}>{dias}</strong>{" "}
          {dias === 1 ? "día" : "días"} para Nochebuena
        </p>
      ) : (
        <p className={styles.texto}>¡Hoy es Nochebuena!</p>
      )}
      <p className={styles.fecha}>24 de diciembre · un momento para compartir</p>
    </section>
  );
};

export default Countdown;
