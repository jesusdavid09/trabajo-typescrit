"use strict";
class UsuarioService {
    constructor() {
        this.usuarios = [];
    }
    crear(usuario) {
        this.usuarios.push(usuario);
    }
    desactivar(id) {
        const usuario = this.usuarios.find(u => u.id === id);
        if (usuario)
            usuario.activo = false;
    }
    listarActivos() {
        return this.usuarios.filter(u => u.activo);
    }
}
const service = new UsuarioService();
service.crear({ id: 1, nombre: "Ana", correo: "ana@mail.com", activo: true });
service.crear({ id: 2, nombre: "Luis", correo: "luis@mail.com", activo: true });
service.desactivar(2);
console.log(service.listarActivos());
