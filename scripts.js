
function boton(){ // declara la función global llamada 'boton'
    window.scrollTo({top:0, behavior: 'smooth'}); // llama a window.scrollTo para mover el scroll de la ventana a la posición 0 con animación suave
} 

// Añade un listener que se activa cuando el DOM está completamente cargado (sin esperar imágenes)
document.addEventListener("DOMContentLoaded", () => {
    // Selecciona todos los elementos con la clase 'Proyecto-titulo' y devuelve un NodeList
    document.querySelectorAll('.Proyecto-titulo').forEach(btn => {
        // Por cada elemento encontrado, añade un manejador para el evento 'click'
        btn.addEventListener('click', function(){
            const Proyecto = this.parentElement; // obtiene la referencia al elemento padre inmediato del botón (elemento .Proyecto)
            Proyecto.classList.toggle('activo'); // alterna la presencia de la clase 'activo' en el elemento padre
        }); // fin del listener 'click' para cada .Proyecto-titulo
    }); // fin del forEach sobre .Proyecto-titulo

    // Selecciona todos los elementos con la clase 'Referencia-titulo' para aplicar la misma lógica que en proyectos
    document.querySelectorAll('.Referencia-titulo').forEach(btn => {
        // Añade un manejador 'click' que alternará la clase 'activo' en el contenedor de referencia
        btn.addEventListener('click', function(){
            const Proyecto = this.parentElement; // obtiene el nodo padre (.Referencia) usando 'this'
            Proyecto.classList.toggle('activo'); // añade o quita la clase 'activo' dependiendo de su estado actual
        });
    });

    // Crear un objeto Date con la fecha y hora actuales
    const fecha = new Date();
    // Definir opciones para formatear la fecha: año numérico, mes en forma larga y día
    const opciones = {year:'numeric', month: 'long', day: 'numeric'};
    // Busca el elemento con id 'fecha-actual' y asigna como texto la fecha formateada en español (es-ES)
    document.getElementById("fecha-actual").textContent = fecha.toLocaleDateString('es-ES', opciones);

    // --- GESTIÓN DE TEMA CLARO/OSCuro -------------------------------------------------
    // Lee la preferencia de tema desde localStorage y la aplica al <body>
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
    } else {
        document.body.classList.remove('dark');
    }

    // Función para alternar tema y persistir la preferencia
    function toggleTheme(){
        const isDark = document.body.classList.toggle('dark'); // añade o quita la clase 'dark'
        localStorage.setItem('theme', isDark ? 'dark' : 'light'); // guarda preferencia
    }

    // Intenta vincular un botón con id 'theme-toggle' si existe en el DOM
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }

    // Prefill: si hay datos guardados del formulario en localStorage, rellenar los campos
    try {
        const savedFormJson = localStorage.getItem('contact_form');
        if (savedFormJson) {
            const saved = JSON.parse(savedFormJson);
            if (saved) {
                const nombreEl = document.getElementById('nombre');
                const emailEl = document.getElementById('email');
                const mensajeEl = document.getElementById('mensaje');
                if (nombreEl && saved.nombre) nombreEl.value = saved.nombre;
                if (emailEl && saved.email) emailEl.value = saved.email;
                if (mensajeEl && saved.mensaje) mensajeEl.value = saved.mensaje;
            }
        }
    } catch (err) {
        console.warn('No se pudo parsear contact_form desde localStorage:', err);
    }

    // --- FIN GESTIÓN DE TEMA --------------------------------------------------------

    // Obtener el formulario por su id para poder añadir validación al enviar
    const formulario = document.getElementById('Formulario');
    if (formulario) { // comprueba que el formulario exista antes de atachar el listener
        formulario.addEventListener('submit', function(e){
            e.preventDefault(); // previene el envío por defecto del formulario para ejecutar validaciones en JS

            const nombre = document.getElementById('nombre'); // referencia al input 'nombre'
            const mensaje = document.getElementById('mensaje'); // referencia al textarea 'mensaje'
            const mail = document.getElementById('email'); // referencia al input 'email'

            // Validación: comprueba que el campo nombre exista y no sea una cadena vacía tras recortar espacios
            if (nombre && nombre.value.trim() === "") {
                alert("Por favor complete el nombre"); // muestra alerta si falla la validación
                nombre.focus(); // mueve el foco al campo 'nombre' para que el usuario lo corrija
                return; // detiene la ejecución del handler para evitar continuar con el envío
            }

            // Validación: comprueba que mensaje exista y no esté vacío
            if (mensaje && mensaje.value.trim() === "") {
                alert("Por favor complete el mensaje"); // informa al usuario
                mensaje.focus(); // pone foco en el textarea
                return; // detiene la ejecución para que el usuario corrija
            }

            // Expresión regular simple para validar formato básico de email (no exhaustiva)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (mail && !emailRegex.test(mail.value)) { // si mail existe y no pasa el test regex
                alert("Por favor ingrese un mail valido"); // alerta de error de formato
                mail.focus(); // pone foco en el campo de email
                return; // detiene la ejecución
            }

            // Si todas las validaciones pasan: guardar los datos en localStorage como JSON
            const formData = {
                nombre: nombre ? nombre.value.trim() : '',
                email: mail ? mail.value.trim() : '',
                mensaje: mensaje ? mensaje.value.trim() : '',
                fecha: new Date().toISOString()
            };
            try {
                localStorage.setItem('contact_form', JSON.stringify(formData)); // persiste el formulario
            } catch (err) {
                console.warn('No se pudo guardar en localStorage:', err);
            }

            // Mensaje de éxito y (opcional) limpiar campos o mostrar confirmación
            alert('Formulario validado correctamente. Datos guardados en localStorage.');
   
        }); // fin del listener 'submit' del formulario
    } // fin del condicional que verifica existencia de formulario
}); // fin del listener 'DOMContentLoaded'
