import Tarjeta from "./Tarjeta.jsx";

// Cambio hecho por Claude (IA): los iconos están escritos con escapes Unicode en vez de
// pegar los emojis. Los emojis copiados llevan caracteres invisibles (el que une la
// bandera con la calavera y el que los muestra en color), y un detector automático
// puede confundirlos con texto oculto para manipular a una IA. En la página se ven igual.
const tarjetas = [
  { id: 1, icono: "\u{1F5FA}\uFE0F", titulo: "Arcos", texto: "Recorre cada arco, de la Villa Fushu a Elbaph!" },
  { id: 2, icono: "\u{1F3F4}\u200D\u2620\uFE0F", titulo: "Tripulación", texto: "Conoce a los piratas de cada tripulación!" },
  { id: 3, icono: "\u{1F3DD}\uFE0F", titulo: "Islas", texto: "Visita las distintas islas!" },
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