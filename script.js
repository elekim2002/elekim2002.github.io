const formulario = document.getElementById("formularioEncuesta");
const tabla = document.getElementById("tablaProspectos");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const especialidad = document.getElementById("especialidad").value;

    const p1 = parseInt(document.getElementById("p1").value);
    const p2 = parseInt(document.getElementById("p2").value);
    const p3 = parseInt(document.getElementById("p3").value);
    const p4 = parseInt(document.getElementById("p4").value);
    const p5 = parseInt(document.getElementById("p5").value);

    const total = p1 + p2 + p3 + p4 + p5;

    let nivel = "";
    let explicacion = "";

    if(total >= 22){

        nivel = "Senior";

        explicacion =
        "Posee habilidades sobresalientes de liderazgo y desempeño.";

    } else if(total >= 17){

        nivel = "Semi Senior";

        explicacion =
        "Cuenta con buenas capacidades y potencial profesional.";

    } else if(total >= 12){

        nivel = "Junior";

        explicacion =
        "Tiene habilidades básicas con áreas de mejora.";

    } else {

        nivel = "Aprendiz";

        explicacion =
        "Necesita fortalecer habilidades profesionales.";

    }

    const prospecto = {
        nombre,
        especialidad,
        total,
        nivel,
        explicacion
    };

    guardarProspecto(prospecto);

    cargarProspectos();

    actualizarEstadisticas();

    alert(explicacion);

    formulario.reset();

});

function guardarProspecto(prospecto){

    let prospectos =
    JSON.parse(localStorage.getItem("prospectos")) || [];

    prospectos.push(prospecto);

    localStorage.setItem(
        "prospectos",
        JSON.stringify(prospectos)
    );

    console.log("Prospecto guardado:", prospecto);

}

function cargarProspectos(){

    tabla.innerHTML = "";

    let prospectos =
    JSON.parse(localStorage.getItem("prospectos")) || [];

    prospectos.forEach(function(prospecto){

        const fila = `
            <tr>
                <td>${prospecto.nombre}</td>
                <td>${prospecto.especialidad}</td>
                <td>${prospecto.total}</td>
                <td>${prospecto.nivel}</td>
            </tr>
        `;

        tabla.innerHTML += fila;

    });

}

function actualizarEstadisticas(){

    let prospectos =
    JSON.parse(localStorage.getItem("prospectos")) || [];

    const estadistica =
    document.querySelector(".estadistica-card h3");

    if(estadistica){
        estadistica.textContent = prospectos.length;
    }

}

window.addEventListener("load", function(){

    cargarProspectos();
    actualizarEstadisticas();

});