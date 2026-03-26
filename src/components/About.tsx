export default function About() {
  return (
    <section id="about" className="py-24">
      <h2 className="text-3xl font-bold mb-10">Sobre mí</h2>

      <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl p-8 max-w-4xl">
        <p className="text-gray-300 leading-relaxed text-lg">
          Soy un <span className="text-blue-400 font-medium">Ingeniero de Software </span> 
          en formación con experiencia en el desarrollo de aplicaciones web a 
través de proyectos académicos y personales. Si bien cuento con conocimientos en 
desarrollo frontend, mi principal fortaleza se encuentra en el backend y en el diseño y gestión 
de bases de datos, enfocándome en la correcta estructuración de la lógica de negocio, la 
integridad de la información y el rendimiento de los sistemas. Me caracterizo por tener la 
capacidad de trabajar en equipo, tener un pensamiento analítico y compromiso con la calidad 
del código, mostrando una actitud proactiva y orientada al aprendizaje continuo dentro del 
ámbito tecnológico.
        </p>

        <p className="text-gray-400 leading-relaxed mt-6">
          Estoy en búsqueda de oportunidades donde pueda{" "}
          <span className="text-gray-200">
            aportar valor desde el primer día
          </span>
          , seguir aprendiendo constantemente y crecer profesionalmente dentro
          de un equipo de desarrollo.
        </p>
      </div>
    </section>
  );
}
