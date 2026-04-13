// Componente Notificacion - Muestra mensajes temporales al usuario
import React, { useEffect } from 'react';

function Notificacion({ mensaje, visible, onOcultar }) {

  // Oculta la notificacion automaticamente despues de 3 segundos
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onOcultar();
      }, 3000);
      // Limpia el timer si el componente se desmonta
      return () => clearTimeout(timer);
    }
  }, [visible, onOcultar]);

  // Si no es visible no renderiza nada
  if (!visible) return null;

  return (
    <div className="notificacion">
      {mensaje}
    </div>
  );
}

export default Notificacion;