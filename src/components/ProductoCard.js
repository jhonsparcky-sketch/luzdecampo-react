// Componente ProductoCard - Tarjeta individual de cada producto
import React, { useState } from 'react';

function ProductoCard({ id, nombre, precio, imagen, descripcion, categoria, etiqueta, onAgregarCarrito }) {
  
  // Estado local para manejar la cantidad seleccionada
  const [cantidad, setCantidad] = useState(1);

  // Incrementa la cantidad (maximo 10)
  const incrementar = () => {
    if (cantidad < 10) setCantidad(cantidad + 1);
  };

  // Decrementa la cantidad (minimo 1)
  const decrementar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1);
  };

  // Maneja el click en agregar al carrito
  const handleAgregar = () => {
    onAgregarCarrito(id, nombre, precio, cantidad);
    setCantidad(1); // Resetea la cantidad
  };

  return (
    <div className="card" data-categoria={categoria}>
      {/* Imagen del producto */}
      <div className="card-img">
        <img src={imagen} alt={nombre} />
        {/* Etiqueta opcional (Nuevo, Popular, Oferta) */}
        {etiqueta && (
          <span className={`etiqueta etiqueta-${etiqueta.toLowerCase()}`}>
            {etiqueta}
          </span>
        )}
      </div>

      {/* Contenido de la tarjeta */}
      <div className="card-content">
        <h3>{nombre}</h3>
        <p className="descripcion">{descripcion}</p>
        <p className="precio">${precio.toLocaleString('es-CO')}</p>

        {/* Control de cantidad */}
        <div className="cantidad-control">
          <button className="btn-cantidad" onClick={decrementar}>-</button>
          <input type="number" value={cantidad} readOnly />
          <button className="btn-cantidad" onClick={incrementar}>+</button>
        </div>

        {/* Boton agregar al carrito */}
        <button className="btn btn-agregar" onClick={handleAgregar}>
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
}

export default ProductoCard;