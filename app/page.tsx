import { appUrl } from "./site";

const features = [
  {
    title: "Colección inteligente",
    body: "Organiza tus modelos por año, serie y estado sin hojas de cálculo."
  },
  {
    title: "Matches reales",
    body: "Encuentra quién tiene lo que buscas y abre conversaciones directas."
  },
  {
    title: "Marketplace integrado",
    body: "Publica, negocia y cierra tratos dentro del mismo flujo."
  }
];

const steps = [
  "Crea tu cuenta en menos de 2 minutos.",
  "Carga o escanea tus modelos para construir tu colección.",
  "Activa wishlist y recibe matches para comprar o intercambiar."
];

export default function Home() {
  return (
    <main>
      <section className="hero wrap">
        <nav className="topbar">
          <div className="brandWrap">
            <div className="brand">
              <img
                src="/dieora_symbol_192.png"
                alt="Logotipo de Dieora"
                width={28}
                height={28}
              />
              <span>DIEORA</span>
            </div>
            <p className="betaNote">Beta pública para coleccionistas</p>
          </div>
          <div className="topLinks">
            <a className="link" href="/privacidad">
              Privacidad
            </a>
            <a className="link" href={appUrl}>
              Iniciar sesión
            </a>
          </div>
        </nav>

        <div className="heroGrid">
          <div>
            <p className="pill">Plataforma para coleccionistas</p>
            <h1>Colecciona, haz match y compra en una sola plataforma.</h1>
            <p className="lead">
              Dieora conecta tu colección con personas que buscan exactamente tus
              piezas y te muestra oportunidades reales para cerrar tratos.
            </p>
            <p className="supportingCopy">
              Sin hojas de cálculo, sin chats dispersos y sin perder de vista qué
              tienes, qué buscas y con quién encaja cada pieza.
            </p>
            <div className="ctaRow">
              <a className="btn primary" href={appUrl}>
                Crear cuenta
              </a>
              <a className="btn ghost" href={appUrl}>
                Ver la app
              </a>
            </div>
          </div>

          <aside className="heroCard">
            <p className="metricLabel">Vista rápida</p>
            <h2>Tu colección, en control</h2>
            <div className="dash">
              <article className="dashStat">
                <p className="dashLabel">Colección</p>
                <p className="dashValue">246</p>
              </article>
              <article className="dashStat">
                <p className="dashLabel">Wishlist</p>
                <p className="dashValue">38</p>
              </article>
              <article className="dashStat">
                <p className="dashLabel">Matches nuevos</p>
                <p className="dashValue accent">12</p>
              </article>
              <article className="dashStat">
                <p className="dashLabel">Inbox</p>
                <p className="dashValue secondary">5</p>
              </article>
            </div>
            <p className="heroNote">
              Catálogo por año, wishlist activa y negociación directa desde el
              mismo flujo.
            </p>
          </aside>
        </div>
      </section>

      <section className="wrap section">
        <h3>Por qué usar Dieora</h3>
        <div className="cards3">
          {features.map((item) => (
            <article className="card" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="cards3 trustGrid">
          <article className="card">
            <p className="metricLabel">Estado</p>
            <h4>Beta pública</h4>
            <p>
              La plataforma ya se puede probar y seguirá iterando con feedback
              real de coleccionistas.
            </p>
          </article>
          <article className="card">
            <p className="metricLabel">Flujo</p>
            <h4>Cuenta, colección y contacto</h4>
            <p>
              El objetivo es concentrar inventario, wishlist, matches e inbox en
              un solo sitio.
            </p>
          </article>
          <article className="card">
            <p className="metricLabel">Importante</p>
            <h4>Pagos y envíos fuera de la plataforma</h4>
            <p>
              Dieora conecta a coleccionistas, pero los acuerdos y entregas se
              cierran entre usuarios.
            </p>
          </article>
        </div>
      </section>

      <section className="wrap section split">
        <div>
          <h3>Cómo funciona</h3>
          <ol>
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div className="metricBox">
          <p className="metricLabel">Objetivo de producto</p>
          <p className="metric">Todo tu ecosistema de colección en una sola app.</p>
          <a className="btn primary" href={appUrl}>
            Empezar ahora
          </a>
        </div>
      </section>

      <footer className="wrap footer">
        <p>Dieora 2026. Construido para coleccionistas.</p>
        <div className="footerLinks">
          <a className="link" href="/privacidad">
            Privacidad
          </a>
          <a className="link" href="/terminos">
            Términos
          </a>
          <a className="link" href="/aviso-legal">
            Aviso legal
          </a>
          <a className="link" href={appUrl}>
            Ir a app.dieora.com
          </a>
        </div>
      </footer>
    </main>
  );
}
