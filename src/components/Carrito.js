// Componente Carrito - Maneja el carrito de compras
import React from 'react';

function Carrito({ productos, onEliminar, onVaciar, onFinalizar }) {

  // Calcula el subtotal sumando todos los productos
  const subtotal = productos.reduce(
    (sum, item) => sum + item.precio * item.cantidad, 0
  );

  // Total de unidades en el carrito
  const totalUnidades = productos.reduce(
    (sum, item) => sum + item.cantidad, 0
  );

  // Descuento del 10% si hay 3 o mas productos
  const descuento = totalUnidades >= 3 ? subtotal * 0.10 : 0;

  // Envio gratis si supera $50.000
  const envio = subtotal >= 50000 ? 0 : 5000;

  // Total final
  const total = subtotal - descuento + envio;

  return (
    <section id="carrito" className="carrito">
      <div className="carrito-container">
        <h2>🛒 Carrito de Compras</h2>

        {/* Carrito vacio */}
        {productos.length === 0 ? (
          <div className="carrito-vacio">
            <p>Tu carrito está vacío</p>
            <a href="#productos" className="btn btn-secundario">
              Ver Productos
            </a>
          </div>
        ) : (
          <div className="carrito-contenido">
            {/* Lista de productos */}
            <div className="carrito-items">
              <ul>
                {productos.map(item => (
                  <li key={item.id} className="item-carrito">
                    <div className="item-info">
                      <div className="item-nombre">{item.nombre}</div>
                      <div className="item-precio">
                        ${item.precio.toLocaleString('es-CO')}
                      </div>
                      <div className="item-cantidad">
                        Cantidad: {item.cantidad}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      {/* Subtotal por producto */}
                      <div style={{ fontWeight: 'bold', color: '#2e7d32', marginBottom: '8px' }}>
                        ${(item.precio * item.cantidad).toLocaleString('es-CO')}
                      </div>
                      {/* Boton eliminar */}
                      <button
                        className="btn-eliminar"
                        onClick={() => onEliminar(item.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resumen del pedido */}
            <div className="carrito-resumen">
              <h3>Resumen del Pedido</h3>
              <div className="resumen-linea">
                <span>Subtotal:</span>
                <span>${subtotal.toLocaleString('es-CO')}</span>
              </div>
              {/* Descuento si aplica */}
              {descuento > 0 && (
                <div className="resumen-linea">
                  <span>Descuento (10%):</span>
                  <span>-${descuento.toLocaleString('es-CO')}</span>
                </div>
              )}
              <div className="resumen-linea">
                <span>Envío:</span>
                <span>{envio === 0 ? 'GRATIS 🎉' : `$${envio.toLocaleString('es-CO')}`}</span>
              </div>
              <div className="resumen-linea total">
                <span><strong>Total:</strong></span>
                <span><strong>${total.toLocaleString('es-CO')}</strong></span>
              </div>

              {/* Botones de accion */}
              <button className="btn btn-principal btn-finalizar" onClick={onFinalizar}>
                Finalizar Compra
              </button>
              <button className="btn btn-secundario" onClick={onVaciar}>
                Vaciar Carrito
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Carrito;