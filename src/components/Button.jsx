import styles from "./Button.module.css";

const Button = ({ children, onClick, variante = "primario", ...resto }) => {
  return (
    <button
      type="button"
      className={`${styles.boton} ${styles[variante]}`}
      onClick={onClick}
      {...resto}
    >
      {children}
    </button>
  );
};

export default Button;
