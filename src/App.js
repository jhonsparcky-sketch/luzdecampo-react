// Componente principal App - Tienda Virtual Luz del Campo
import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import ProductoCard from './components/ProductoCard';
import Carrito from './components/Carrito';
import Notificacion from './components/Notificacion';
import Footer from './components/Footer';
import productosData from './datos';

function App() {

  // Estado del carrito de compras
  const [carrito, setCarrito] = useState([]);

  // Estado del filtro de categoria activo
  const [filtro, setFiltro] = useState('todos');

  // Estado de la notificacion
  const [notificacion, setNotificacion] = useState({ mensaje: '', visible: false });

  // Muestra una notificacion temporal
  const mostrarNotificacion = (mensaje) => {
    setNotificacion({ mensaje, visible: true });
  };

  // Oculta la notificacion
  const ocultarNotificacion = () => {
    setNotificacion({ mensaje: '', visible: false });
  };

  // Agrega un producto al carrito
  const agregarAlCarrito = (id, nombre, precio, cantidad) => {
    setCarrito(prevCarrito => {
      const productoExistente = prevCarrito.find(item => item.id === id);
      if (productoExistente) {
        // Si ya existe, actualiza la cantidad
        return prevCarrito.map(item =>
          item.id === id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        );
      }
      // Si no existe, agrega nuevo producto
      return [...prevCarrito, { id, nombre, precio, cantidad }];
    });
    mostrarNotificacion(`✅ ${nombre} agregado al carrito`);
  };

  // Elimina un producto del carrito
  const eliminarDelCarrito = (id) => {
    setCarrito(prevCarrito => prevCarrito.filter(item => item.id !== id));
    mostrarNotificacion('🗑️ Producto eliminado del carrito');
  };

  // Vacia todo el carrito
  const vaciarCarrito = () => {
    setCarrito([]);
    mostrarNotificacion('🗑️ Carrito vaciado');
  };

  // Finaliza la compra via WhatsApp
  const finalizarCompra = () => {
    if (carrito.length === 0) {
      mostrarNotificacion('⚠️ El carrito esta vacio');
      return;
    }
    let mensaje = '🌾 *PEDIDO - LUZ DEL CAMPO* 🌾\n\n*Productos:*\n';
    carrito.forEach((item, index) => {
      mensaje += `${index + 1}. ${item.nombre}\n`;
      mensaje += `   Cantidad: ${item.cantidad}\n`;
      mensaje += `   Precio: $${(item.precio * item.cantidad).toLocaleString('es-CO')}\n\n`;
    });
    mensaje += '¡Gracias por tu compra! 💚';
    const url = `https://wa.me/573153435369?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  // Filtra los productos segun la categoria seleccionada
  const productosFiltrados = filtro === 'todos'
    ? productosData
    : productosData.filter(p => p.categoria === filtro);

  // Total de productos en el carrito
  const totalCarrito = carrito.reduce((sum, item) => sum + item.cantidad, 0);

  return (
    <div className="App">

      {/* Barra de navegacion */}
      <Navbar
        cantidadCarrito={totalCarrito}
        onCarritoClick={() => {}}
      />

      {/* Notificacion flotante */}
      <Notificacion
        mensaje={notificacion.mensaje}
        visible={notificacion.visible}
        onOcultar={ocultarNotificacion}
      />

      {/* Seccion Hero */}
      <section id="inicio" className="hero">
        <div className="hero-content">
          <h2>Bienvenido a Luz del Campo</h2>
          <p>Productos frescos y naturales directamente de la finca.</p>
          <p className="hero-subtitle">
            🌱 Calidad garantizada | 🚚 Envios a domicilio | 💚 100% natural
          </p>
          <a href="#productos" className="btn btn-principal">Ver Productos</a>
        </div>
      </section>

      {/* Seccion Productos */}
      <section id="productos" className="productos">
        <h2>Nuestros Productos</h2>
        <p className="seccion-descripcion">
          Encuentra todo lo que necesitas para tu mascota y tu hogar
        </p>

        {/* Filtros por categoria */}
        <div className="filtros">
          {['todos', 'mascotas', 'alimentos', 'huevos'].map(cat => (
            <button
              key={cat}
              className={`filtro-btn ${filtro === cat ? 'active' : ''}`}
              onClick={() => setFiltro(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Grid de productos */}
        <div className="grid-productos">
          {productosFiltrados.map(producto => (
            <ProductoCard
              key={producto.id}
              {...producto}
              onAgregarCarrito={agregarAlCarrito}
            />
          ))}
        </div>
      </section>

      {/* Seccion Ofertas */}
      <section id="ofertas" className="ofertas">
        <div className="ofertas-content">
          <h2>🔥 Ofertas Especiales</h2>
          <div className="ofertas-grid">
            <div className="oferta-card">
              <h3>Descuento por Volumen</h3>
              <p>Compra 3 o mas productos y recibe un <strong>10% de descuento</strong></p>
            </div>
            <div className="oferta-card">
              <h3>Envio Gratis</h3>
              <p>En compras superiores a <strong>$50.000</strong></p>
            </div>
            <div className="oferta-card">
              <h3>Cliente Frecuente</h3>
              <p>Acumula puntos y recibe <strong>beneficios exclusivos</strong></p>
            </div>
          </div>
        </div>
      </section>

      {/* Componente Carrito */}
      <Carrito
        productos={carrito}
        onEliminar={eliminarDelCarrito}
        onVaciar={vaciarCarrito}
        onFinalizar={finalizarCompra}
      />

      {/* Seccion Contacto */}
<section id="contacto" className="contacto">
  <h2>📞 Contactanos</h2>
  <div className="contacto-grid">
    <div className="contacto-info">
      <h3>Luz del Campo</h3>
      <p>📍 Libano, Tolima, Colombia</p>
      <p>📱 WhatsApp: <a href="https://wa.me/573153435369" target="_blank" rel="noreferrer">+57 3153435369</a></p>
      <p>📧 info@luzdelcampo.com</p>
      <p>🕐 Lun - Sab: 7:00 AM - 6:00 PM</p>
    </div>
    <div className="contacto-form">
      <h3>Envianos un mensaje</h3>
      <input type="text" placeholder="Tu nombre" />
      <input type="email" placeholder="Tu email" />
      <textarea placeholder="Tu mensaje" rows="4"></textarea>
      <button className="btn btn-principal">Enviar Mensaje</button>
    </div>
  </div>
</section>

      {/* Pie de pagina */}
      <Footer />

    </div>
  );
}

export default App;