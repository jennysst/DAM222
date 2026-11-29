/* consultas SQL y operaciones CRUD. */

import { obtenerBD } from "../database/database";

export async function obtenerUsuarios() {
    const bd = await obtenerBD();
    const usuarios = await bd.getAllAsync('SELECT * FROM usuarios');
    console.log(usuarios);
    return usuarios;
}

export async function insertarUsuario(nombre, edad) {
    const bd = await obtenerBD();
    await bd.runAsync('INSERT INTO usuarios (nombre, edad) VALUES (?, ?)', nombre, edad);
}

export async function modificarUsuario(id, nombre, edad) {
    const bd = await obtenerBD();
    await bd.runAsync(
        'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?', nombre, edad, id
    );
}

export async function eliminarUsuario(id) {
    const bd = await obtenerBD();
    await bd.runAsync(
        'DELETE from usuarios WHERE id = ?', id
    );
}

export async function buscarUsuario(id) {
    const bd = await obtenerBD();
    return await bd.getFirstAsync(
        'SELECT nombre, edad FROM usuarios WHERE id = ?', id
    );
}