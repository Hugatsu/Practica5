export default function Tarjeta({ icono, titulo, texto }) {
  return (
    <article className="rounded-xl bg-white/70 p-6 shadow-md transition motion-safe:hover:-translate-y-1 hover:shadow-xl dark:bg-white/10">
      <span aria-hidden="true" className="text-4xl">{icono}</span>
      <h3 className="mt-4 font-display text-2xl">{titulo}</h3>
      <p className="mt-2 leading-relaxed">{texto}</p>
    </article>
  );
}