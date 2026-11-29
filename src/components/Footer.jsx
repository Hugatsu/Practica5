const enlaces = ["Inicio", "Arcos", "Tripulación", "Contacto"];

export default function Footer() {
  return (
    <footer className="bg-noche px-4 py-10 text-dia dark:bg-dia dark:text-noche">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        {/* Izquierda: nombre y descripción */}
        <div>
          <p className="font-display text-3xl">Log Pose</p>
          <p className="mt-1 text-sm">Proyecto de clase.</p>
        </div>

        {/* Derecha: enlaces */}
        <ul className="flex flex-wrap justify-center gap-4">
          {enlaces.map((enlace) => (
            <li key={enlace}>
              <a
                href="#"
                className="rounded px-2 py-2 hover:underline focus-visible:ring-2 focus-visible:ring-current"
              >
                {enlace}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Abajo: créditos */}
      <p className="mx-auto mt-8 max-w-5xl border-t border-dia/20 pt-6 text-center text-xs">
        One Piece © Eiichiro Oda / Toei Animation · Hecho por Hugo Aparicio Guillén · 3º INSO C
      </p>
    </footer>
  );
}