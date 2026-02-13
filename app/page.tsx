const features = [
  {
    title: "Combate táctico",
    description:
      "Dirige a tu escuadrón en batallas intensas donde cada decisión cambia el destino del bastión.",
  },
  {
    title: "Exploración viva",
    description:
      "Recorre bosques antiguos, ruinas olvidadas y ciudades en guerra llenas de secretos.",
  },
  {
    title: "Progreso de héroes",
    description:
      "Desbloquea habilidades únicas, equipa reliquias legendarias y forma tu estilo de juego.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <p className="kicker">Nuevo RPG de acción</p>
        <h1>La Vanguardia del Bastión</h1>
        <p className="lead">
          Defiende el último bastión de la humanidad y conviértete en la leyenda que
          cambiará la historia del reino.
        </p>
        <div className="actions">
          <a className="btn btn-primary" href="#registro">
            Jugar pronto
          </a>
          <a className="btn btn-secondary" href="#caracteristicas">
            Ver características
          </a>
        </div>
      </section>

      <section id="caracteristicas" className="features">
        <h2>¿Por qué te va a encantar?</h2>
        <div className="grid">
          {features.map((feature) => (
            <article key={feature.title} className="card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="registro" className="cta">
        <h2>Únete a la beta cerrada</h2>
        <p>
          Sé de los primeros en probar el juego, recibir recompensas exclusivas y dar
          forma al futuro de esta aventura.
        </p>
        <form className="signup" action="#" method="post">
          <label htmlFor="email">Correo electrónico</label>
          <div>
            <input id="email" name="email" type="email" placeholder="tu@email.com" required />
            <button type="submit">Quiero entrar</button>
          </div>
        </form>
      </section>
    </main>
  );
}
