// CLASE 1: Representa una tarea individual
class Tarea {
    constructor(nombre) {
        this.nombre = nombre;
        this.completa = false; // Por defecto no está completa
    }

    // Método para marcar como completa/incompleta
    completar() {
        this.completa = !this.completa;
    }
    
    // Método para editar el nombre
    editar(nuevoNombre) {
        this.nombre = nuevoNombre;
    }
}

// CLASE 2: Gestiona la lista de tareas y el DOM
class GestorDeTareas {
    constructor() {
        // Intentamos cargar tareas guardadas, si no hay, iniciamos array vacío
        const tareasGuardadas = JSON.parse(localStorage.getItem('misTareas'));
        this.tareas = tareasGuardadas ? tareasGuardadas.map(t => {
            // Reconstruimos los objetos Tarea porque JSON pierde los métodos
            let tarea = new Tarea(t.nombre);
            tarea.completa = t.completa;
            return tarea;
        }) : [];
        
        this.render(); // Mostrar tareas al iniciar
    }

    agregarTarea(nombre) {
        // Validación: no permitir vacíos
        if (nombre.trim() === '') {
            alert("Por favor, escribe una tarea.");
            return;
        }

        const nuevaTarea = new Tarea(nombre);
        this.tareas.push(nuevaTarea);
        this.guardarYRenderizar();
    }

    eliminarTarea(indice) {
        // Splice elimina elementos de un array
        this.tareas.splice(indice, 1);
        this.guardarYRenderizar();
    }

    editarTarea(indice) {
        const nuevoNombre = prompt("Edita tu tarea:", this.tareas[indice].nombre);
        // Validamos que no lo deje vacío al editar
        if (nuevoNombre && nuevoNombre.trim() !== '') {
            this.tareas[indice].editar(nuevoNombre);
            this.guardarYRenderizar();
        }
    }

    toggleCompletada(indice) {
        this.tareas[indice].completar();
        this.guardarYRenderizar();
    }

    // Método auxiliar para guardar en LocalStorage y actualizar pantalla
    guardarYRenderizar() {
        localStorage.setItem('misTareas', JSON.stringify(this.tareas));
        this.render();
    }

    // Manipulación del DOM (Mostrar en HTML)
    render() {
        const listaUI = document.getElementById('lista-tareas');
        listaUI.innerHTML = ''; // Limpiar lista actual

        // Uso de forEach (ES6+) para recorrer tareas
        this.tareas.forEach((tarea, index) => {
            const li = document.createElement('li');

            // Uso de Template Literals (ES6+) para el HTML interno
            // Operador ternario para añadir clase si está completa
            li.innerHTML = `
                <span class="${tarea.completa ? 'completada' : ''}" 
                      onclick="gestor.toggleCompletada(${index})" 
                      style="cursor:pointer;" 
                      title="Click para marcar como completa">
                    ${tarea.nombre}
                </span>
                <div class="acciones">
                    <button class="btn-editar" onclick="gestor.editarTarea(${index})">Editar</button>
                    <button class="btn-eliminar" onclick="gestor.eliminarTarea(${index})">Eliminar</button>
                </div>
            `;
            
            listaUI.appendChild(li);
        });
    }
}

// Inicialización
const gestor = new GestorDeTareas();

// Event Listener para el botón de agregar
document.getElementById('agregar-tarea').addEventListener('click', () => {
    const input = document.getElementById('nueva-tarea');
    gestor.agregarTarea(input.value);
    input.value = ''; // Limpiar input después de agregar
});

// Permitir agregar presionando "Enter"
document.getElementById('nueva-tarea').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const input = document.getElementById('nueva-tarea');
        gestor.agregarTarea(input.value);
        input.value = '';
    }
});