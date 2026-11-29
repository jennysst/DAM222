/* conexión, inicialización y creación de tablas. */

import * as SQLite from 'expo-sqlite';

let bd = null;

export async function obtenerBD() {
    if (bd) {
        return bd;
    }

    bd = await SQLite.openDatabaseAsync('usuariosDB');

    /* ``: alt gr + } */
    await bd.execAsync(`
        PRAGMA journal_mode = WAL;

        CREATE TABLE IF NOT EXISTS usuarios(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            edad INT NOT NULL
        );
    `);
    return bd;
};
