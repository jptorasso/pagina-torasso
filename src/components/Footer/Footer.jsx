import React from "react";
import "./Footer.css";
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        <a
          href="https://www.linkedin.com/in/juanpablotorasso/"
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
        >
          <i className="fab fa-linkedin"></i>
        </a>
        <a
          href="https://wa.me/543492582839?text=Hola%20Juan%20Pablo%2C%20quiero%20consultarte%20por%20un%20proyecto"
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp"
        >
          <i className="fab fa-whatsapp"></i>
        </a>
        <a
          href="mailto:j@gmail.com?subject=Consulta%20CV%20-%20Juan%20Pablo%20Torasso"
          title="Enviar Email"
        >
          <i className="fas fa-envelope"></i>
        </a>
      </div>
      <p className="footer-copy">© 2025 Juan Pablo Torasso</p>
    </footer>
  );
}
