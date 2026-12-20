import styles from "./CampaignTitle.module.css";

const CampaignTitle = ({ campana }) => {
  return (
    <section className={styles.portada} aria-labelledby="titulo-campana">
      <div className={styles.texto}>
        <p className={styles.etiqueta}>{campana.fechas}</p>
        <h1 id="titulo-campana" className={styles.titulo}>
          {campana.titulo}
        </h1>
        <p className={styles.subtitulo}>{campana.subtitulo}</p>
        <p className={styles.nota}>{campana.nota}</p>
      </div>
      <img
        className={styles.imagen}
        src={campana.imagen}
        alt={campana.imagenAlt}
      />
    </section>
  );
};

export default CampaignTitle;
