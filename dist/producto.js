"use strict";
class Producto {
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
}
class Inventario {
    constructor() {
        this.productos = [];
    }
    agregarProducto(producto) {
        this.productos.push(producto);
    }
    buscarPorNombre(nombre) {
        return this.productos.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
    }
    listarTodos() {
        return this.productos;
    }
    valorTotalInventario() {
        return this.productos.reduce((total, p) => total + p.precio * p.stock, 0);
    }
}
const inventario = new Inventario();
inventario.agregarProducto(new Producto(1, "Teclado", 50, 10));
inventario.agregarProducto(new Producto(2, "Mouse", 30, 20));
console.log(inventario.buscarPorNombre("mouse"));
console.log("Valor total:", inventario.valorTotalInventario());
