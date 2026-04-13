// Datos de los productos de la tienda Luz del Campo
import concentrado from './concentrado-perro.jpg';
import hueso from './hueso-perro.jpg';
import huevos from './huevos-campesinos.jpg';
import verduras from './verduras-frescas.jpg';

const productos = [
  {
    id: 1,
    nombre: "Concentrado para Perro",
    precio: 25000,
    imagen: concentrado,
    descripcion: "Alimento balanceado premium para perros adultos. Bolsa de 25kg.",
    categoria: "mascotas",
    etiqueta: "Popular"
  },
  {
    id: 2,
    nombre: "Hueso Natural",
    precio: 5000,
    imagen: hueso,
    descripcion: "Hueso 100% natural para perros. Ideal para la salud dental.",
    categoria: "mascotas",
    etiqueta: null
  },
  {
    id: 3,
    nombre: "Huevos Campesinos",
    precio: 18000,
    imagen: huevos,
    descripcion: "Huevos frescos de gallinas libres. Cubeta de 30 unidades.",
    categoria: "huevos",
    etiqueta: "Nuevo"
  },
  {
    id: 4,
    nombre: "Verduras Frescas",
    precio: 5000,
    imagen: verduras,
    descripcion: "Paquete surtido de verduras organicas del dia.",
    categoria: "alimentos",
    etiqueta: "Oferta"
  }
];

export default productos;