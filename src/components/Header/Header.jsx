import React from "react";
import "./Header.css";


export default function Header() {
  return (
    <>
      <header className="header">
        <div className="header__top">
          <h1 className="header__title">Juan Pablo Torasso</h1>
          <p className="header__subtitle">
            Desarrollador de Software · FULL STACK
          </p>
        </div>

        <div className="header__bio">
          <p>
            Soy desarrollador de software con varios años construyendo soluciones web
            y de escritorio.
          </p>
          <p>
            He participado en proyectos como e-commerce, sistemas de reservas y
            sitios personales, integrando autenticación, bases de datos y UIs
            responsivas. Me motiva resolver problemas reales con tecnología.
          </p>
        </div>

        <div className="code-gallery" aria-label="Galería de capturas de código">
          <figure className="code-item">
            <img
              src="https://www.yunbitsoftware.com/blog/wp-content/uploads/2021/03/18907-scaled-e1616676774448.jpg"
              alt="Script SQL para generación de turnos"
              loading="lazy"
            />
            <figcaption>Adapta tu sistema</figcaption>
          </figure>
          <figure className="code-item">
            <img
              src="https://conasa.grupocibernos.com/hs-fs/hubfs/CRM%2C%20software%20CRM.png?width=685&name=CRM,%20software%20CRM.png"
              alt="Código C# con Identity y reglas de autorización"
              loading="lazy"
            />
            <figcaption>Agiliza la gestion comercial</figcaption>
          </figure>
          <figure className="code-item">
            <img
              src="https://media.licdn.com/dms/image/v2/C4D12AQE1i3CYcekK7g/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1591043966967?e=2147483647&v=beta&t=bgTTBM9WzCyllJFIKYEQ9BS1KH3JTTuyxtVhpBAzFDg"
              alt="Componente React de carrito de compras"
              loading="lazy"
            />
            <figcaption>Genera reportes</figcaption>
          </figure>
          <figure className="code-item">
            <img
                src="https://hostingplus.ar/wp-content/uploads/2025/07/Mejores-Practicas-para-el-Carrito-de-Compras-en-Tiendas-Online1.jpg"
                alt="Componente React de carrito y checkout"
                loading="lazy"
            />
            <figcaption>Carrito y checkout</figcaption>
           </figure>
        </div>
      </header>

      <nav className="navbar">
        <input type="checkbox" id="menu-toggle" className="menu-toggle" />
        <label htmlFor="menu-toggle" className="hamburger" aria-label="Abrir menú">
          &#9776;
        </label>
        <ul className="menu">
          <li><a href="#personales">Datos Personales</a></li>
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>
    </>
  );
}
