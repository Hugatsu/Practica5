import Tarjeta from "./Tarjeta.jsx";

const tarjetas = [
  { id: 1, icono: "🗺️", titulo: "Arcos", texto: "Recorre cada arco, de la Villa Fushu a Elbaph!" },
  { id: 2, icono: "🏴‍☠️", titulo: "Tripulación", texto: "Conoce a los piratas de cada tripulación!" },
  { id: 3, icono: "🏝️", titulo: "Islas", texto: "Visita las distintas islas!" },
];

export default function Destacados() {
  return (
    <section className="px-4 py-16 md:py-24">
      <h2 className="mb-10 text-center font-display text-4xl md:text-5xl">
        Elige tu rumbo
      </h2>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
        {tarjetas.map((t) => (
            //Aqui pasan de Destacados a tarjeta como atributos
          <Tarjeta key={t.id} icono={t.icono} titulo={t.titulo} texto={t.texto} />
        ))}
      </div>
    </section>
  );
}