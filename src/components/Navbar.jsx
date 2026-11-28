const enlaces = ["Inicio", "Sagas", "Tripulación", "Contacto"];

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4">
      <a href="#" className="font-display text-3xl">
        Log Pose
      </a>

      <ul className="hidden gap-6 md:flex">
        {enlaces.map((enlace) => (
          <li key={enlace}>
            <a
              href="#"
              className="rounded px-2 py-1 hover:underline focus-visible:ring-2 focus-visible:ring-current"
            >
              {enlace}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}