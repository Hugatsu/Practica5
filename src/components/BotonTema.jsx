export default function BotonTema() {
  function cambiarTema() {
    document.documentElement.classList.toggle("dark");
  }

  return (
    <button
      type="button"
      onClick={cambiarTema}
      aria-label="Cambiar entre modo día y modo noche"
      className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
    >
      {/* De día se ve la luna (para pasar a noche) */}
      <img src="/modo-noche.png" alt="" className="size-8 invert dark:hidden" />

      {/* De noche se ve el sol (para pasar a día) */}
      <img src="/modo-dia.png" alt="" className="hidden size-8 invert dark:block" />
    </button>
  );
}