async function getAtracciones() {

    try {

        const respuestaServidor = await fetch("http://localhost:3001/atracciones")


        const datosAtracciones = await respuestaServidor.json();


        return datosAtracciones;

    } catch (error) {

        console.error("Error al obtener los usuarios", error);
    }


}



//POST USUARIOS AQUI S EVA A CREAR LA FUNCION PARA GUARDAR UN NUEVO USUARIO


async function postAtracciones(atraccion) {

    try {

        const respuesta = await fetch("http://localhost:3001/atracciones", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(atraccion)

        })

        const datosUsuarios = await respuesta.json();

        return datosUsuarios;

    } catch (error) {

        console.error("Error al obtener los usuarios", error);
    }



}



//PATCH


async function patchAtracciones(atraccion, id) {

    try {

        const respuesta = await fetch("http://localhost:3001/atracciones/" + id, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(atraccion)

        })

        const datosUsuarios = await respuesta.json();

        return datosUsuarios;

    } catch (error) {

        console.error("Error al actualizar los cambios", error);
    }
}



//DELETE



async function deleteAtracciones(id) {

    try {

        const respuesta = await fetch("http://localhost:3001/atracciones/" + id, {
            method: "DELETE",
        })

        const datosUsuarios = await respuesta.json();

        return datosUsuarios;

    } catch (error) {

        console.error("Error al Eliminar el registro", error);
    }
}

export { getAtracciones, postAtracciones, patchAtracciones, deleteAtracciones }



