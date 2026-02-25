import { getAtracciones, postAtracciones, patchAtracciones, deleteAtracciones } from "../server-js/servicio_parque.js";

const nombreAtraccion = document.getElementById('nombre_atraccion');
const categoria = document.getElementById('categoria');
const estadoCrear = document.getElementById('estado_crear');
const alturaMinima = document.getElementById('altura_minima');
const tiempoEspera = document.getElementById('tiempo_espera');
const btn_prin = document.getElementById('btn_prin');
const contenedor = document.getElementById('contenedor');

btn_prin.addEventListener("click", async function () {
    // Validación de campos vacíos
    if (!nombreAtraccion.value || !categoria.value || !estadoCrear.value || !alturaMinima.value || !tiempoEspera.value) {
        Swal.fire({
            icon: "warning",
            title: "Campos incompletos",
            text: "Por favor, llena todos los campos antes de guardar.",
            background: "#0a0b1e",
            color: "#fff",
            confirmButtonColor: "#7000ff"
        });
        return;
    }

    const nuevaAtraccion = {
        nombre: nombreAtraccion.value,
        categoria: categoria.value,
        estado: estadoCrear.value,
        altura: alturaMinima.value,
        espera: tiempoEspera.value
    };

    try {
        await postAtracciones(nuevaAtraccion);
        Swal.fire({
            icon: "success",
            title: "¡Guardado!",
            text: "La atracción ha sido agregada con éxito.",
            background: "#0a0b1e",
            color: "#fff",
            timer: 2000,
            showConfirmButton: false
        });

        // Limpiar campos
        nombreAtraccion.value = "";
        alturaMinima.value = "";
        tiempoEspera.value = "";

        mostrarAtracciones();
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "No se pudo guardar la atracción.",
            background: "#0a0b1e",
            color: "#fff"
        });
    }
})


async function mostrarAtracciones() {
    const atracciones = await getAtracciones();
    if (contenedor) {
        contenedor.innerHTML = "";

        atracciones.forEach(atraccion => {
            const card = document.createElement("div");
            card.classList.add("atraccion-card");

            const idSpan = document.createElement("span");
            idSpan.classList.add("id-tag");
            idSpan.textContent = `#${atraccion.id}`;

            const titulo = document.createElement("h3");
            titulo.textContent = atraccion.nombre || 'Sin nombre';

            const tag = document.createElement("span");
            tag.classList.add("categoria-tag");
            tag.textContent = atraccion.categoria;

            const statusTag = document.createElement("span");
            statusTag.classList.add("status-tag");
            statusTag.classList.add(`status-${(atraccion.estado || 'Activo').toLowerCase().replace(/ /g, '-')}`);
            statusTag.textContent = atraccion.estado || 'Activo';

            const infoDiv = document.createElement("div");
            infoDiv.classList.add("card-info-extra");

            const alturaP = document.createElement("p");
            alturaP.innerHTML = `📏 Altura: <strong>${atraccion.altura || '0'}cm</strong>`;

            const esperaP = document.createElement("p");
            esperaP.innerHTML = `⏳ Espera: <strong>${atraccion.espera || '0'}min</strong>`;

            infoDiv.appendChild(alturaP);
            infoDiv.appendChild(esperaP);

            const actionsDiv = document.createElement("div");
            actionsDiv.classList.add("card-actions");

            const btnActualizar = document.createElement("button");
            btnActualizar.classList.add("btn-update");
            btnActualizar.textContent = "Actualizar";

            const btnEliminar = document.createElement("button");
            btnEliminar.classList.add("btn-delete");
            btnEliminar.textContent = "Eliminar";

            actionsDiv.appendChild(btnActualizar);
            actionsDiv.appendChild(btnEliminar);

            card.appendChild(idSpan);
            card.appendChild(titulo);
            card.appendChild(tag);
            card.appendChild(statusTag);
            card.appendChild(infoDiv);
            card.appendChild(actionsDiv);

            btnEliminar.addEventListener("click", async function () {
                const result = await Swal.fire({
                    title: '¿Estás seguro?',
                    text: "No podrás revertir esto.",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#ff0055',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Sí, eliminar',
                    cancelButtonText: 'Cancelar',
                    background: "#0a0b1e",
                    color: "#fff"
                });

                if (result.isConfirmed) {
                    await deleteAtracciones(atraccion.id);
                    Swal.fire({
                        title: 'Eliminado',
                        text: 'La atracción ha sido borrada.',
                        icon: 'success',
                        background: "#0a0b1e",
                        color: "#fff",
                        timer: 1500,
                        showConfirmButton: false
                    });
                    mostrarAtracciones();
                }
            });

            btnActualizar.addEventListener("click", function () {
                actionsDiv.style.display = 'none';

                let inputNombre = document.createElement("input");
                inputNombre.value = atraccion.nombre;
                inputNombre.placeholder = "Nuevo nombre";

                let inputAltura = document.createElement("input");
                inputAltura.type = "text";
                inputAltura.value = atraccion.altura || "";
                inputAltura.placeholder = "Nueva altura (cm)";

                let inputEspera = document.createElement("input");
                inputEspera.type = "text";
                inputEspera.value = atraccion.espera || "";
                inputEspera.placeholder = "Nuevo tiempo (min)";

                let selectEstado = document.createElement("select");
                const opciones = ["Activo", "Mantenimiento", "Fuera de servicio"];
                opciones.forEach(opt => {
                    let o = document.createElement("option");
                    o.value = opt;
                    o.textContent = opt;
                    if (opt === atraccion.estado) o.selected = true;
                    selectEstado.appendChild(o);
                });

                let btnGuardar = document.createElement("button");
                btnGuardar.textContent = "Guardar Cambios";
                btnGuardar.classList.add("btn-update");
                btnGuardar.style.marginTop = "10px";
                btnGuardar.style.width = "100%";

                card.appendChild(inputNombre);
                card.appendChild(inputAltura);
                card.appendChild(inputEspera);
                card.appendChild(selectEstado);
                card.appendChild(btnGuardar);

                btnGuardar.addEventListener("click", async function () {
                    if (!inputNombre.value || !inputAltura.value || !inputEspera.value) {
                        Swal.fire({
                            icon: "error",
                            title: "Faltan datos",
                            text: "Todos los campos deben estar llenos.",
                            background: "#0a0b1e",
                            color: "#fff"
                        });
                        return;
                    }

                    const cambios = {
                        nombre: inputNombre.value,
                        estado: selectEstado.value,
                        altura: inputAltura.value,
                        espera: inputEspera.value
                    };

                    await patchAtracciones(cambios, atraccion.id);
                    Swal.fire({
                        icon: "success",
                        title: "Actualizado",
                        text: "Atracción modificada correctamente.",
                        background: "#0a0b1e",
                        color: "#fff",
                        timer: 1500,
                        showConfirmButton: false
                    });
                    mostrarAtracciones();
                });
            });

            contenedor.appendChild(card);
        });
    }
}

mostrarAtracciones();
