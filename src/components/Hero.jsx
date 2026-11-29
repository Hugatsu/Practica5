export default function Hero(){
    return(
        <section className="relative flex min-h-screen items-start justify-center overflow-hidden px-4 text-center">
            {/*Capa de abajo del todo, los videos*/}
            <video
                src="/dia.mp4"
                autoPlay
                loop
                playsInline
                muted
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover dark:hidden object-[46%_center] md:object-center">
            </video>
            <video
                src="/noche.mp4"
                autoPlay
                loop
                playsInline
                muted
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover hidden dark:block object-[46%_center] md:object-center">
            </video>

            {/* Oscurecemos el video para que lo que hay encima se lea bien, el 50 es la transparencia*/}
            <div className="absolute inset-0 bg-black/50"/>

            {/* Capa principal, donde esta todo el contenido */}
            <div className="relative max-w-2xl text-white pt-30 motion-safe:animate-entrada">
                <h1 className="font-display text-5xl md:text-7xl">Log Pose</h1>
                <p className="mt-4 text-lg md:text-xl">
                    Oro, fama, poder. Todo lo tuvo el hombre que en su día se autoproclamó el rey de los piratas, ¡GOLD ROGER! 
                    -«¿Mi tesoro? Es tuyo si lo quieres.»
                </p>
                <a href="#" className="mt-8 inline-block rounded-lg bg-dia px-6 py-3 font-semibold text-noche hover:opacity-90 focus-visible:ring-2 focus-visible:ring-white">
                    ¡Encuéntralo!
                </a>
            </div>
        </section>
    );
}