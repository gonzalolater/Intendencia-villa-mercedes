import React, { useState } from "react";

const WHATSAPP_NUMBER = "5492657628338";
const FORMSUBMIT_ENDPOINT =
  "https://formsubmit.co/ajax/aguilar.daniel.gonzalo@gmail.com";

const CATEGORIES = [
  "Todas",
  "Seguridad y Justicia",
  "Producción y Energía",
  "Modernización",
];

const priorities = [
  {
    number: "01",
    category: "Seguridad y Justicia",
    title: "Averiguación de Antecedentes en menos de 5 horas",
    impact: "Fin a las demoras de 24 h sin asistencia ni medicación.",
    description:
      "Convenio de articulación con la Policía provincial para aportar un nodo municipal de identificación biométrica rápida. Reemplaza el fichaje manual en papel por validación dactilar instantánea, garantizando procesos ágiles y dignos.",
  },
  {
    number: "02",
    category: "Seguridad y Justicia",
    title: "Orquestación de Denuncias con IA (SISTEM-A)",
    impact: "Respuestas judiciales más rápidas para casos urgentes.",
    description:
      "Plataforma tecnológica en articulación con la Fiscalía para agilizar el procesamiento de denuncias. Clasifica prioridades de riesgo en tiempo real y elimina los cuellos de botella administrativos en casos urgentes.",
  },
  {
    number: "03",
    category: "Modernización",
    title: "Auditoría, Transparencia y Ciberseguridad",
    impact: "Cuentas públicas auditables y datos vecinales protegidos.",
    description:
      "Control abierto del gasto municipal en tiempo real, protocolos de ciberseguridad de alto estándar y auditoría técnica permanente para blindar los sistemas de la ciudad y garantizar transparencia total.",
  },
  {
    number: "04",
    category: "Producción y Energía",
    title: "Polo de Manufactura 3D, Robótica y Energía",
    impact: "Empleo técnico local y soluciones para el agro y la ciudad.",
    description:
      "Centro municipal de impresión 3D y desarrollo electromecánico articulado con generación energética local. Fabricación de drones y robótica modular para el agro, sanidad ambiental y asistencia civil.",
  },
  {
    number: "05",
    category: "Modernización",
    title: "Ciudadano Tecnológico de Primer Nivel",
    impact: "Trámites simples y seguimiento real de reclamos barriales.",
    description:
      "Modernización integral para que cada vecino resuelva trámites desde el celular y siga en tiempo real reclamos de alumbrado, bacheo o limpieza, sin burocracia y con asistencia inteligente.",
  },
  {
    number: "06",
    category: "Producción y Energía",
    title: "Proyecto AET (Aqua Electric Technology)",
    impact: "Energía limpia y cuidado del agua con innovación local.",
    description:
      "Infraestructura tecnológica propia que integra conservación hídrica, generación de energía renovable y trazabilidad transparente de los recursos para bajar costos y cuidar el entorno.",
  },
  {
    number: "07",
    category: "Modernización",
    title: "SLAT (Ecosistema y Wallet Digital)",
    impact: "Más ventas para comercios locales y pagos sin trabas.",
    description:
      "Billetera digital local diseñada para pagos ágiles, reducción de comisiones para los comercios de Villa Mercedes y herramientas financieras seguras y accesibles para cada vecino.",
  },
];

const credentials = [
  { value: "+20 años", label: "Experiencia en industria y tecnología" },
  { value: "7 ejes", label: "Proyectos estructurales medibles" },
  { value: "100%", label: "Gestión abierta y auditable" },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [formData, setFormData] = useState({
    nombre: "",
    barrio: "",
    mensaje: "",
    voluntario: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const filteredPriorities =
    activeCategory === "Todas"
      ? priorities
      : priorities.filter((p) => p.category === activeCategory);

  const handleNavClick = () => setMenuOpen(false);

  const getWhatsAppUrl = () => {
    const { nombre, barrio, mensaje, voluntario } = formData;
    const hasInput =
      nombre.trim() || barrio.trim() || mensaje.trim() || voluntario;

    if (!hasInput) {
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hola Gonzalo, te escribo desde tu página de Villa Mercedes 2027."
      )}`;
    }

    const lines = [
      "Hola Gonzalo, te escribo desde la página de Villa Mercedes 2027.",
      nombre.trim() && `Nombre: ${nombre.trim()}`,
      barrio.trim() && `Barrio: ${barrio.trim()}`,
      mensaje.trim() && `Propuesta/Consulta: ${mensaje.trim()}`,
      voluntario && "Quiero sumarme como voluntario/a del proyecto.",
    ].filter(Boolean);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Nueva propuesta vecinal - Barrio ${formData.barrio}`,
          _template: "table",
          _captcha: "false",
          Nombre: formData.nombre,
          Barrio: formData.barrio,
          Mensaje: formData.mensaje,
          Voluntario: formData.voluntario ? "Sí, quiere sumarse" : "No",
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success === "false" || data.success === false) {
        throw new Error(data.message || "No se pudo enviar el mensaje.");
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Error FormSubmit:", err);
      setError(
        err.message ||
          "Hubo un problema al enviar tu mensaje. Intentá nuevamente."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <header className="site-header">
        <a
          aria-label="Gonzalo Aguilar, inicio"
          className="brand"
          href="#inicio"
          onClick={handleNavClick}
        >
          <span aria-hidden="true" className="brand-mark">
            GA
          </span>
          <span className="brand-copy">
            <strong>Gonzalo Aguilar</strong>
            <span>Intendente · Villa Mercedes 2027</span>
          </span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav
          id="main-navigation"
          aria-label="Navegación principal"
          className={`main-nav ${menuOpen ? "is-open" : ""}`}
        >
          <a href="#proyecto" onClick={handleNavClick}>
            El proyecto
          </a>
          <a href="#sobre-mi" onClick={handleNavClick}>
            Sobre mí
          </a>
          <a href="#proyectos" onClick={handleNavClick}>
            Propuestas
          </a>
          <a className="nav-cta" href="#participa" onClick={handleNavClick}>
            Sumate <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Villa Mercedes, San Luis · Intendencia 2027
            </p>
            <h1 id="hero-title">
              El futuro de
              <br />
              nuestra ciudad
              <br />
              <span>lo hacemos</span>
              <br />
              <span className="highlight">entre todos.</span>
            </h1>
            <p className="hero-description">
              Gestión moderna, tecnología aplicada a problemas reales y escucha
              activa en cada barrio para transformar Villa Mercedes.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#proyectos">
                Ver propuestas <ArrowIcon />
              </a>
              <a className="button button-outline" href="#participa">
                Dejá tu idea
              </a>
            </div>
          </div>

          <div
            aria-label="Villa Mercedes, una ciudad para compartir"
            className="hero-art"
            role="img"
          >
            <div className="art-sun" />
            <div className="art-orbit art-orbit-one" />
            <div className="art-orbit art-orbit-two" />
            <div className="art-ribbon">VM</div>
            <div className="cityscape cityscape-back">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="cityscape cityscape-front">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="art-caption">
              <span>El lugar que elegimos</span>
              <strong>Villa Mercedes</strong>
            </div>
            <span aria-hidden="true" className="art-star">
              ✳
            </span>
          </div>

          <a className="scroll-cue" href="#proyecto">
            <span className="scroll-line" />
            Deslizá para conocer
          </a>
        </section>

        <section className="intro-section" id="proyecto">
          <p className="section-index">01 / EL PROYECTO</p>
          <div className="intro-content">
            <h2>
              Una ciudad mejor
              <br />
              <span>se construye con método y equipo.</span>
            </h2>
            <div className="intro-note">
              <p>
                Villa Mercedes tiene el talento, la industria y la fuerza para
                dar un salto de calidad. Proponemos una gestión municipal que
                cuida nuestra identidad, ordena los procesos y usa la tecnología
                donde realmente importa.
              </p>
              <p>
                Menos burocracia, más seguridad, cuentas transparentes y obras
                con planificación técnica real al servicio de cada vecino.
              </p>
              <a className="text-link" href="#proyectos">
                Explorar los 7 ejes estratégicos <ArrowIcon />
              </a>
            </div>
          </div>
          <div aria-hidden="true" className="intro-stamp">
            <span>HECHO</span>
            <strong>acá</strong>
            <span>CON VOS</span>
          </div>
        </section>

        <section className="about-section" id="sobre-mi">
          <div className="about-container">
            <div className="section-heading">
              <div>
                <p className="section-index">02 / SOBRE MÍ</p>
                <h2>
                  Trayectoria, gestión
                  <br />
                  <span>y capacidad técnica.</span>
                </h2>
              </div>
            </div>

            <div className="about-metrics">
              {credentials.map((item) => (
                <div className="metric-card" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="about-content">
              <div className="about-text-block">
                <p>
                  Soy <strong>Gonzalo Daniel Aguilar</strong>, Ingeniero de
                  Software Senior y Arquitecto de Sistemas radicado en Villa
                  Mercedes. Con más de 20 años de trabajo de campo en el sector
                  industrial y liderazgo técnico en inteligencia artificial,
                  ciberseguridad y sistemas complejos, sé cómo convertir ideas
                  ambiciosas en infraestructura que funciona.
                </p>
                <p>
                  Hoy pongo esa experiencia al servicio de nuestra ciudad: con
                  el rigor de la ingeniería y la cercanía de quien camina los
                  mismos barrios, para resolver problemas concretos con
                  soluciones transparentes y medibles.
                </p>
              </div>
              <div className="about-actions">
                <a
                  className="button button-dark"
                  href="https://www.linkedin.com/in/gonzalo-daniel-aguilar/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver trayectoria en LinkedIn <ArrowIcon />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="priorities-section" id="proyectos">
          <div className="section-heading">
            <div>
              <p className="section-index">03 / PROPUESTAS ESTRUCTURALES</p>
              <h2>
                Ideas concretas y tecnología
                <br />
                para una ciudad que avanza.
              </h2>
            </div>
            <p>
              Siete ejes de gestión diseñados para modernizar la seguridad,
              impulsar la producción local y devolverle eficiencia al municipio.
            </p>
          </div>

          <div
            className="category-filters"
            role="tablist"
            aria-label="Filtrar propuestas por eje"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${
                  activeCategory === category ? "is-active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="priority-grid" role="tabpanel">
            {filteredPriorities.map((priority) => (
              <article className="priority-card" key={priority.number}>
                <div className="priority-meta">
                  <span className="priority-number">{priority.number}</span>
                  <span className="priority-tag">{priority.category}</span>
                </div>
                <h3>{priority.title}</h3>
                <p className="priority-impact">
                  <strong>Impacto:</strong> {priority.impact}
                </p>
                <p>{priority.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="join-section" id="participa">
          <div className="join-decoration" aria-hidden="true">
            <span>V</span>
            <span>M</span>
          </div>

          <div className="join-copy">
            <p className="section-index">04 / PARTICIPACIÓN VECINAL</p>
            <h2>
              Tu voz también
              <br />
              <span>construye ciudad.</span>
            </h2>
            <p>
              Contanos qué necesita tu barrio o sumate al equipo de trabajo para
              construir juntos la Villa Mercedes de 2027.
            </p>

            {submitted ? (
              <div className="join-success" role="status">
                <strong>
                  ¡Gracias por sumarte, {formData.nombre || "vecino"}!
                </strong>
                <p>
                  Recibimos tu mensaje. Cada aporte nos ayuda a construir un
                  plan de gobierno desde los barrios.
                </p>
                <button
                  type="button"
                  className="button button-light"
                  onClick={() => {
                    setSubmitted(false);
                    setError("");
                    setFormData({
                      nombre: "",
                      barrio: "",
                      mensaje: "",
                      voluntario: false,
                    });
                  }}
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form className="join-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>
                    <span>Nombre y apellido</span>
                    <input
                      type="text"
                      required
                      placeholder="Ej. María Gómez"
                      value={formData.nombre}
                      onChange={(e) =>
                        setFormData({ ...formData, nombre: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    <span>Barrio</span>
                    <input
                      type="text"
                      required
                      placeholder="Ej. La Ribera, Centro, Estación..."
                      value={formData.barrio}
                      onChange={(e) =>
                        setFormData({ ...formData, barrio: e.target.value })
                      }
                    />
                  </label>
                </div>

                <label>
                  <span>¿Qué propuesta o problema querés acercarnos?</span>
                  <textarea
                    rows={3}
                    required
                    placeholder="Escribí tu idea o necesidad de tu barrio..."
                    value={formData.mensaje}
                    onChange={(e) =>
                      setFormData({ ...formData, mensaje: e.target.value })
                    }
                  />
                </label>

                <label className="form-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.voluntario}
                    onChange={(e) =>
                      setFormData({ ...formData, voluntario: e.target.checked })
                    }
                  />
                  <span>Quiero sumarme como voluntario/a del proyecto</span>
                </label>

                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}

                <div className="join-actions">
                  <button
                    type="submit"
                    className="button button-light"
                    disabled={sending}
                  >
                    {sending ? "Enviando..." : "Enviar por email"} <ArrowIcon />
                  </button>

                  <a
                    className="button button-whatsapp"
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Escribir por WhatsApp <ArrowIcon />
                  </a>
                </div>
              </form>
            )}
          </div>

          <span aria-hidden="true" className="join-star">
            ✳
          </span>
        </section>
      </main>

      <footer className="site-footer">
        <a
          aria-label="Gonzalo Aguilar, inicio"
          className="brand footer-brand"
          href="#inicio"
        >
          <span aria-hidden="true" className="brand-mark">
            GA
          </span>
          <span className="brand-copy">
            <strong>Gonzalo Aguilar</strong>
            <span>Villa Mercedes · 2027</span>
          </span>
        </a>
        <p>Un proyecto técnico, transparente y colectivo para nuestra ciudad.</p>
        <a className="back-to-top" href="#inicio">
          Volver arriba ↑
        </a>
      </footer>
    </>
  );
}

export default Home;
