// Componente Footer - Pie de pagina con informacion de contacto
import React from 'react';
import logo from '../logo-icono.png';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Logo */}
        <img src={logo} alt="Luz del Campo" className="logo-footer" />
        <p>© 2025 Luz del Campo - Productos frescos de la finca</p>
        <p className="footer-creditos">
          Desarrollado con 💚 por Jhon Arley Alvarez
        </p>

        {/* Enlaces rapidos */}
        <div className="footer-links">
          <a href="#productos">Productos</a>
          <a href="#ofertas">Ofertas</a>
          <a href="#contacto">Contacto</a>
        </div>

        {/* Informacion de contacto */}
        <div className="footer-contacto">
          <p>📍 Libano, Tolima, Colombia</p>
          <p>📱 WhatsApp: +57 3153435369</p>
          <p>🕐 Lun - Sáb: 7:00 AM - 6:00 PM</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;