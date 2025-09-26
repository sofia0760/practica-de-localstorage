const formulario = document.getElementById('formulario_curso');
const inputCurso = document.getElementById('curso');
const inputProfesor = document.getElementById('profesor');
const inputPrecio = document.getElementById('precio');
const inputCiudad = document.getElementById('ciudad');
const inputCupo = document.getElementById('cupo');
const inputMensaje = document.getElementById('mensaje_curso');
const btnEliminar = document.getElementById('borrar')


formulario_curso.addEventListener('submit', (e) => {
    e.preventDefault();
    const curso = inputCurso.value.trim();
    const cupo = inputCupo.value.trim();
    const profesor = inputProfesor.value.trim();
    const precio = inputPrecio.value.trim();
    const ciudad = inputCiudad.value.trim();

    if (curso == "" || cupo == "" || profesor == "" || precio == "" || ciudad == "") {
        alert("Por favor, rellene los campos ninguno puede estar vacio");
    }

    // en el ejercicio anterior era solo un valor. ahora estamos creando un ibjeto con varias caracteristicas con sus diferentes claves y valores
    const nuevoCurso = {
        nombre: curso,
        profesor: profesor,
        precio: precio,
        ciudad: ciudad,
        cupo: cupo
    }

    // CAPTURAMOS EL ARREGLO EXISTENTE EN EL LOCALSTORAGE O LO CREAMOS VACIO SI NO EXISTE PREVIAMENTE
    const cursosGuardados = JSON.parse(localStorage.getItem('cursos')) || [];
    // Agregamos al  arreglo []  cursos guardados ,el nuevo curso {}
    cursosGuardados.push(nuevoCurso);

    localStorage.setItem('cursos', JSON.stringify(cursosGuardados));  
    formulario.reset();

});

document.addEventListener("DOMContentLoaded", () => {
    const cursoCreado = localStorage.getItem('curso');

    if (cursoCreado) {

        // el JSON.parse se usa para convertir una cadena de texto a un objeto
        const objetoCurso = JSON.parse(cursoCreado)
        inputMensaje.innerHTML = 'curso: ' + objetoCurso.nombre + '<br>' + 'profesor: ' + objetoCurso.profesor + '<br>' + 'precio: ' + objetoCurso.precio + '<br>' + 'ciudad: ' + objetoCurso.ciudad + '<br>' + 'cupo: ' + objetoCurso.cupo;
    }

    
});
btnEliminar.addEventListener('click', () => {
    localStorage.removeItem('cursos');
    inputMensaje.innerHTML = ('cursos eliminado exitosamente');
})
