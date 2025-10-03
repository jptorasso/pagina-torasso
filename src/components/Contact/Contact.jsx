import React, { useMemo, useState } from "react";
import "./Contact.css";

const ALL = "Todos";

const SKILLS = [
  { nombre: "HTML", icon: "fab fa-html5", nivel: 90, años: 3, categoria: "Frontend" },
  { nombre: "CSS", icon: "fab fa-css3-alt", nivel: 85, años: 3, categoria: "Frontend" },
  { nombre: "JavaScript", icon: "fab fa-js-square", nivel: 70, años: 2, categoria: "Frontend" },
  { nombre: "React", icon: "fab fa-react", nivel: 70, años: 1, categoria: "Frontend" },

  { nombre: "C#", icon: "fab fa-cuttlefish", nivel: 85, años: 5, categoria: "Backend" },
  { nombre: ".NET", icon: "fab fa-microsoft", nivel: 80, años: 4, categoria: "Backend" },
  { nombre: "SQL Server", icon: "fas fa-database", nivel: 85, años: 5, categoria: "Backend" },

  { nombre: "GitHub", icon: "fab fa-github", nivel: 60, años: 1, categoria: "Herramientas" },
  { nombre: "Jira", icon: "fas fa-tasks", nivel: 70, años: 1, categoria: "Herramientas" },

  { nombre: "Docker", icon: "fab fa-docker", nivel: 40, años: 1, categoria: "Cloud" },
];

const CATEGORIES = [ALL, "Frontend", "Backend", "Herramientas", "Cloud"];

function SkillCard({ icon, nombre, nivel, años }) {
  return (
    <div className="skill-card fade-in-up" title={`${nombre} • ${años} año(s)`}>
      <div className="skill-head">
        <i className={icon} aria-hidden="true"></i>
        <span className="skill-nombre">{nombre}</span>
      </div>

      <div className="skill-meter" role="progressbar" aria-valuenow={nivel} aria-valuemin={0} aria-valuemax={100}>
        <div className="skill-meter__fill" style={{ width: `${nivel}%` }} />
      </div>

      <div className="skill-meta">
        <span className="skill-nivel">{nivel}%</span>
        <span className="skill-años">{años} año{años !== 1 ? "s" : ""}</span>
      </div>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ nombre: "", email: "", asunto: "", mensaje: "", empresa: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = "Campo requerido.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Email inválido.";
    if (!form.asunto.trim()) e.asunto = "Campo requerido.";
    if (!form.mensaje.trim() || form.mensaje.trim().length < 10) e.mensaje = "Minimo 10 caracteres.";
    return e;
  };

  const onChange = (ev) => {
    const { name, value } = ev.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (form.empresa) return;

    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    const to = "jptorasso@gmail.com";
    const subject = `Contacto desde CV - ${form.asunto}`;
    const body =
`Nombre: ${form.nombre}
Email: ${form.email}

Mensaje:
${form.mensaje}`;

    const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    setSent(true);
    setForm({ nombre: "", email: "", asunto: "", mensaje: "", empresa: "" });
  };

  return (
    <div className="contact-box">
      <h3 className="contact-title">
        <i className="fa-solid fa-paper-plane"></i> Contacto
      </h3>

      <form className="contact-form" onSubmit={onSubmit} noValidate>

        <input
          type="text"
          name="empresa"
          value={form.empresa}
          onChange={onChange}
          className="hp"
          tabIndex="-1"
          autoComplete="off"
        />

        <div className="row">
          <div className="field">
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              name="nombre"
              value={form.nombre}
              onChange={onChange}
              placeholder="Ej: Juan Pablo Torasso"
              required
            />
            {errors.nombre && <small className="error">{errors.nombre}</small>}
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="Ej: tu@email.com"
              required
            />
            {errors.email && <small className="error">{errors.email}</small>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="asunto">Asunto</label>
          <input
            id="asunto"
            name="asunto"
            value={form.asunto}
            onChange={onChange}
            placeholder="Consulta sobre desarrollo web"
            required
          />
          {errors.asunto && <small className="error">{errors.asunto}</small>}
        </div>

        <div className="field">
          <label htmlFor="mensaje">Mensaje</label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows={5}
            value={form.mensaje}
            onChange={onChange}
            placeholder="Contame brevemente qué necesitás…"
            required
          />
          {errors.mensaje && <small className="error">{errors.mensaje}</small>}
        </div>

        <button className="btn primary" type="submit">
          Enviar
        </button>

        {sent && (
          <p className="ok">
            Formulario enviado correctamente. ¡Gracias!
          </p>
        )}
      </form>
    </div>
  );
}

export default function Contact() {
  const [activeCat, setActiveCat] = useState(ALL);

  const filtered = useMemo(
    () => (activeCat === ALL ? SKILLS : SKILLS.filter((s) => s.categoria === activeCat)),
    [activeCat]
  );

  return (
    <section id="conocimientos" className="conocimientos">
      <h2 className="section-title">
        <i className="fas fa-code" aria-hidden="true"></i> Conocimientos
      </h2>

      <div className="chips">
        {CATEGORIES.map((categoria) => (
          <button
            key={categoria}
            className={`chip ${activeCat === categoria ? "chip--active" : ""}`}
            onClick={() => setActiveCat(categoria)}
            aria-pressed={activeCat === categoria}
          >
            {categoria}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {filtered.map((s) => (
          <SkillCard key={s.nombre} {...s} />
        ))}
      </div>

      <ContactForm />
    </section>
  );
}
