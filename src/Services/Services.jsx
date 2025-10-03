import React from "react";
import "./Services.css";

const SERVICES = [
  {
    id: "webapps",
    titulo: "Desarrollo de Apps Web",
    icon: "fas fa-laptop-code",
    descrip:
      "Aplicaciones web modernas, y seguras. Desde e-commerce a paneles administrativos.",
    features: [
      "Frontend en React con UI moderna",
      "Backend en .NET / APIs REST",
      "Base de datos SQL Server",
      "Autenticación y roles",

    ],
    tarjeta: "Fullstack",
  },
  {
    id: "integraciones",
    titulo: "Integraciones y Automatizaciones",
    icon: "fas fa-plug",
    descrip:
      "Conectá tus sistemas y ahorrá tiempo. Integración con APIs, pasarelas de pago, planillas y servicios cloud.",
    features: [
      "Consumo/creación de APIs",
      "Sincronización con planillas/CSV",
      "Notificaciones email/WhatsApp",
      "Monitoreo y logs",
    ],
    tarjeta: "Productividad",
  },
  {
    id: "consultoria",
    titulo: "Consultoría y Soporte",
    icon: "fas fa-headset",
    descrip:
      "Mantenimiento y mejora de proyectos existentes. Soporte a usuarios y equipos.",
    features: [
      "Revisión de arquitectura y código",
      "Optimización de performance",
      "Seguridad y backups",
      "Deploy y versionado (GitHub)",
    ],
    tarjeta: "Servicio continuo",
  },
];

function ServiceCard({ titulo, icon, descrip, features, tarjeta }) {
  return (
    <article className="svc-card fade-in-up">
      <div className="svc-card__head">
        <i className={`${icon} svc-card__icon`} aria-hidden="true"></i>
        <div className="svc-card__titles">
          <h3>{titulo}</h3>
          <span className="svc-chip">{tarjeta}</span>
        </div>
      </div>

      <p className="svc-card__desc">{descrip}</p>

      <ul className="svc-card__list">
        {features.map((f) => (
          <li key={f}>
            <i className="fas fa-check-circle" aria-hidden="true"></i> {f}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Services() {
  return (
    <section id="servicios" className="services">
      <header className="services__header">
        <h2 className="section-title">
          <i className="fas fa-rocket" aria-hidden="true"></i> Servicios
        </h2>
        <p className="section-subtitle">
          Desarrollo <strong>web</strong> a medida, integraciones y{" "}
          <strong>consultoría de soporte</strong> para impulsar tus proyectos.
        </p>
      </header>

      <div className="svc-grid">
        {SERVICES.map((s) => (
          <ServiceCard key={s.id} {...s} />
        ))}
      </div>
    </section>
  );
}
