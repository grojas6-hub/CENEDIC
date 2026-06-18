// --- Control de Sesión e Inicialización ---
document.addEventListener("DOMContentLoaded", function() {
    verificarSesion();
});

function verificarSesion() {
    let usuarioActivo = localStorage.getItem("usuarioActivo");
    
    if (usuarioActivo) {
        // Si hay una sesión activa, muestra la app directamente
        document.getElementById("seccion-auth").classList.add("oculto");
        document.getElementById("seccion-app").classList.remove("oculto");
        document.getElementById("nombre-usuario-activo").textContent = usuarioActivo;
        
        // Limpia la lista visual antes de cargar para evitar duplicados
        document.getElementById("lista").innerHTML = "";
        cargarTareas(usuarioActivo);
    } else {
        // Si no hay sesión, muestra el login
        document.getElementById("seccion-auth").classList.remove("oculto");
        document.getElementById("seccion-app").classList.add("oculto");
    }
}

function conmutarFormularios(mostrarRegistro) {
    if (mostrarRegistro) {
        document.getElementById("form-login").classList.add("oculto");
        document.getElementById("form-registro").classList.remove("oculto");
    } else {
        document.getElementById("form-login").classList.remove("oculto");
        document.getElementById("form-registro").classList.add("oculto");
    }
}

// --- Lógica de Autenticación (Auth) ---

function registrarUsuario() {
    let usuario = document.getElementById("registro-usuario").value.trim().toLowerCase();
    let contrasena = document.getElementById("registro-contrasena").value.trim();

    if (usuario === "" || contrasena === "") {
        alert("Por favor completa todos los campos.");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    
    // Verificar si el usuario ya existe
    let existe = usuarios.some(u => u.usuario === usuario);
    if (existe) {
        alert("El nombre de usuario ya está registrado.");
        return;
    }

    // Guardar nuevo usuario
    usuarios.push({ usuario: usuario, contrasena: contrasena });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    
    alert("¡Registro exitoso! Ya puedes iniciar sesión.");
    
    // Limpiar campos y volver al login
    document.getElementById("registro-usuario").value = "";
    document.getElementById("registro-contrasena").value = "";
    conmutarFormularios(false);
}

function iniciarSesion() {
    let usuario = document.getElementById("login-usuario").value.trim().toLowerCase();
    let contrasena = document.getElementById("login-contrasena").value.trim();

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    
    // Buscar coincidencia de credenciales
    let usuarioValido = usuarios.find(u => u.usuario === usuario && u.contrasena === contrasena);

    if (usuarioValido) {
        localStorage.setItem("usuarioActivo", usuario);
        // Limpiar campos de login
        document.getElementById("login-usuario").value = "";
        document.getElementById("login-contrasena").value = "";
        verificarSesion();
    } else {
        alert("Usuario o contraseña incorrectos.");
    }
}

function cerrarSesion() {
    localStorage.removeItem("usuarioActivo");
    // SOLUCIÓN: Limpia la lista del DOM al cerrar sesión para que no se quede pegada al cambiar de usuario
    document.getElementById("lista").innerHTML = ""; 
    verificarSesion();
}

// --- Lógica de Tareas Enlazadas al Usuario ---

function agregar() {
    let usuarioActivo = localStorage.getItem("usuarioActivo");
    let tareaInput = document.getElementById("tarea");
    let tareaTexto = tareaInput.value.trim();

    if (tareaTexto === "") {
        alert("Escribe una tarea");
        return;
    }

    crearElementoTarea(tareaTexto, usuarioActivo);
    guardarTareaEnStorage(tareaTexto, usuarioActivo);
    tareaInput.value = "";
}

function crearElementoTarea(texto, usuario) {
    let li = document.createElement("li");
    li.textContent = texto + " ";

    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.style.width = "auto";
    botonEliminar.style.marginLeft = "10px";

    botonEliminar.onclick = function () {
        li.remove();
        eliminarTareaDeStorage(texto, usuario);
    };

    li.appendChild(botonEliminar);
    document.getElementById("lista").appendChild(li);
}

function obtenerTareasDeStorage(usuario) {
    let tareas = localStorage.getItem("tareas_" + usuario);
    return tareas ? JSON.parse(tareas) : [];
}

function guardarTareaEnStorage(nuevaTarea, usuario) {
    let tareas = obtenerTareasDeStorage(usuario);
    tareas.push(nuevaTarea);
    localStorage.setItem("tareas_" + usuario, JSON.stringify(tareas));
}

function eliminarTareaDeStorage(tareaAEliminar, usuario) {
    let tareas = obtenerTareasDeStorage(usuario);
    tareas = tareas.filter(t => t !== tareaAEliminar);
    localStorage.setItem("tareas_" + usuario, JSON.stringify(tareas));
}

function cargarTareas(usuario) {
    let tareas = obtenerTareasDeStorage(usuario);
    tareas.forEach(function(tarea) {
        crearElementoTarea(tarea, usuario);
    });
}