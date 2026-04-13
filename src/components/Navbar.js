// Componente Navbar - Barra de navegacion principal de Luz del Campo
import React from 'react';
import logo from '../logo-icono.png';

function Navbar({ cantidadCarrito, onCarritoClick }) {
  return (
    <header className="header">
      <div className="header-content">
        {/* Logo y nombre de la tienda */}
        <a href="#inicio" className="logo">
          <img src={logo} alt="Luz del Campo" className="logo-img" />
          <span className="logo-texto">Luz del Campo</span>
        </a>

        {/* Enlaces de navegacion */}
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#productos">Productos</a>
          <a href="#ofertas">Ofertas</a>
          <a href="#contacto">Contacto</a>
          {/* Icono del carrito con contador */}
          <a href="#carrito" className="carrito-nav" onClick={onCarritoClick}>
            🛒 Carrito{' '}
            <span className="badge">{cantidadCarrito}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
