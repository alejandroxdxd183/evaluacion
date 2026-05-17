let boton = document.getElementById("btnValidar");

boton.addEventListener("click", validarFormulario);

function validarFormulario(){

    let nombre =
    document.getElementById("nombre");

    let correo =
    document.getElementById("correo");

    let lenguaje =
    document.getElementById("lenguaje");

    let terminos =
    document.getElementById("terminos").checked;

    let datos =
    document.getElementById("datos").checked;

    let mensaje =
    document.getElementById("mensaje");

    nombre.style.border =
    "1px solid gray";

    correo.style.border =
    "1px solid gray";

    lenguaje.style.border =
    "1px solid gray";

    if(nombre.value === ""){

        mensaje.innerHTML =
        "Ingresa tu nombre";

        mensaje.style.color =
        "red";

        nombre.style.border =
        "2px solid red";

        return;
    }

    if(correo.value === ""){

        mensaje.innerHTML =
        "Ingresa tu correo";

        mensaje.style.color =
        "red";

        correo.style.border =
        "2px solid red";

        return;
    }

    if(!correo.value.includes("@")){

        mensaje.innerHTML =
        "Correo invalido";

        mensaje.style.color =
        "red";

        correo.style.border =
        "2px solid red";

        return;
    }

    if(lenguaje.value === ""){

        mensaje.innerHTML =
        "Selecciona un lenguaje";

        mensaje.style.color =
        "red";

        lenguaje.style.border =
        "2px solid red";

        return;
    }

    if(!terminos || !datos){

        mensaje.innerHTML =
        "Marca los checkbox";

        mensaje.style.color =
        "red";

        return;
    }

    mensaje.innerHTML =
    "Formulario validado";

    mensaje.style.color =
    "green";

    window.open(
        "",
        "ventana",
        "width=300,height=200"
    ).document.write(
        "<h2>Datos enviados</h2>"
    );
}

let botonFecha =
document.getElementById("btnFecha");

botonFecha.addEventListener(
    "click",
    verificarFechas
);

function verificarFechas(){

    let inicio =
    document.getElementById("inicio").value;

    let cierre =
    document.getElementById("cierre").value;

    let mensajeFecha =
    document.getElementById("mensajeFecha");

    if(inicio === "" || cierre === ""){

        mensajeFecha.innerHTML =
        "Completa ambas fechas";

        mensajeFecha.style.color =
        "red";

        return;
    }

    if(inicio > cierre){

        alert(
            "La fecha inicio no puede ser mayor a la fecha cierre"
        );
    }
    else{

        mensajeFecha.innerHTML =
        "Fechas correctas";

        mensajeFecha.style.color =
        "green";

        window.open(
            "",
            "resultado",
            "width=300,height=200"
        ).document.write(
            "<h2>Fechas validadas</h2>"
        );
    }
}

function cambiarColor(){

    document.getElementById(
        "titulo"
    ).style.color = "blue";
}

function ocultarImagen(){

    document.getElementById(
        "imagen"
    ).style.display = "none";
}

function mostrarImagen(){

    document.getElementById(
        "imagen"
    ).style.display = "block";
}

function agrandarTexto(){

    document.getElementById(
        "titulo"
    ).style.fontSize = "40px";
}