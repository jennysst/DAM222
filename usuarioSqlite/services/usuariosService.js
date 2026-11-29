/* validaciones */

import { Alert } from "react-native";
import { insertarUsuario } from "../repositories/usuariosRepository";
import { modificarUsuario } from "../repositories/usuariosRepository";

export function validarInputs(nombre, edad) {

    if (!nombre.trim() || !edad.trim()) {
        Alert.alert('Campos incompletos', 'Complete todos los campos');
        return false;
    } else if (!isNaN(nombre)) {
        Alert.alert('Tipo de dato incorrecto', 'El nombre no puede ser un numero')
        return false;
    } else if (isNaN(edad)) {
        Alert.alert('Tipo de dato incorrecto', 'La edad debe ser un numero')
        return false;
    } else {
        return true;
    }
}

export async function guardarUsuario(nombre, edad) {
    const validacion = validarInputs(nombre, edad);
    if (validacion) {
        await insertarUsuario(nombre, Number(edad));
        Alert.alert('Usuario guardado correctamente')
        return true;
    }
    return false;
}

export async function actualizarUsuario(id, nombre, edad) {
    const validacion = validarInputs(nombre, edad);
    if (validacion) {
        await modificarUsuario(Number(id), nombre, Number(edad));
        Alert.alert('Usuario actualizado correctamente')
        return true;
    }
    return false;
}