import BotonTema from "./BotonTema";

const enlaces = ["Inicio", "Arcos", "Tripulación", "Contacto"];

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 fixed top-0 bg-dia/20 dark:bg-noche/20 w-full z-10">
      <a href="#">
        <img src="/logPose.png" alt="Log Pose" className="h-12"/>
      </a>
      <div className="flex items-center gap-4">
        <ul className="hidden gap-6 md:flex text-white">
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
        <BotonTema/>
      </div>
    </nav>
  );
}