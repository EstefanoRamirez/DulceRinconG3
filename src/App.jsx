import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header";
import CampaignTitle from "./components/CampaignTitle";
import Countdown from "./components/Countdown";
import ShareBar from "./components/ShareBar";
import Seccion from "./components/Seccion";
import Filtro from "./components/Filtro";
import AdventGrid from "./components/AdventGrid";
import Resumen from "./components/Resumen";
import DoorModal from "./components/DoorModal";
import Footer from "./components/Footer";
import { puertas } from "./data/puertas";
import { loadAbiertas, saveAbiertas } from "./data/storage";
import pastel from "./assets/pastel.svg";

const campana = {
  fechas: "Del 1 al 24 de diciembre",
  titulo: "Una dulce sorpresa cada día.",
  subtitulo: "24 días, 24 sorpresas dulces: abre una puerta cada día hasta Navidad.",
  nota: "Modo demostración · Todas las puertas disponibles",
  imagen: pastel,
  imagenAlt: "Ilustración de un pastel rosado con frutos rojos y una cinta vino",
};

const opcionesFiltro = [
  { id: "todas", etiqueta: "Todas" },
  { id: "abiertas", etiqueta: "Abiertas" },
  { id: "cerradas", etiqueta: "Sin abrir" },
];

const App = () => {
  const [abiertas, setAbiertas] = useState(() => loadAbiertas([]));
  const [diaActivo, setDiaActivo] = useState(null);
  const [filtro, setFiltro] = useState("todas");

  useEffect(() => {
    const tituloAnterior = document.title;
    document.title = `Dulce Rincón · ${abiertas.length} de ${puertas.length} puertas abiertas`;
    return () => {
      document.title = tituloAnterior;
    };
  }, [abiertas.length]);

  const abrirPuerta = (id) => {
    if (!abiertas.includes(id)) {
      const siguiente = [...abiertas, id];
      setAbiertas(siguiente);
      saveAbiertas(siguiente);
    }
    setDiaActivo(id);
  };

  const cerrarModal = useCallback(() => setDiaActivo(null), []);

  const moverDia = (paso) => {
    const indice = puertas.findIndex((puerta) => puerta.id === diaActivo);
    const nuevo = (indice + paso + puertas.length) % puertas.length;
    abrirPuerta(puertas[nuevo].id);
  };

  const reiniciar = () => {
    setAbiertas([]);
    saveAbiertas([]);
  };

  const visibles = puertas.filter((puerta) => {
    if (filtro === "abiertas") {
      return abiertas.includes(puerta.id);
    }
    if (filtro === "cerradas") {
      return !abiertas.includes(puerta.id);
    }
    return true;
  });

  const puertaActiva = puertas.find((puerta) => puerta.id === diaActivo);

  return (
    <>
      <Header />
      <main>
        <CampaignTitle campana={campana} />
        <Countdown />
        <ShareBar mensaje="Elige una puerta. Descubre algo delicioso." />
        <Seccion titulo="Calendario de adviento">
          <Filtro opciones={opcionesFiltro} activo={filtro} onCambiar={setFiltro} />
          <AdventGrid puertas={visibles} abiertas={abiertas} onAbrir={abrirPuerta} />
        </Seccion>
        <Seccion titulo="Tus puertas abiertas">
          <Resumen puertas={puertas} abiertas={abiertas} onReiniciar={reiniciar} />
        </Seccion>
      </main>
      <Footer />
      {puertaActiva ? (
        <DoorModal
          puerta={puertaActiva}
          total={puertas.length}
          imagen={pastel}
          imagenAlt="Ilustración de un pastel rosado con frutos rojos"
          onCerrar={cerrarModal}
          onAnterior={() => moverDia(-1)}
          onSiguiente={() => moverDia(1)}
        />
      ) : null}
    </>
  );
};

export default App;
