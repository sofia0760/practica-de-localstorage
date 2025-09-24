const formulario = document.getElementById("formulario");
const inombre = document.getElementById("nombre");
const saludo = document.getElementById("saludo");
const btnEliminar = document.getElementById('borrar');
const usuarioC = document.getElementById('usuarioCreado');


document.addEventListener('DOMContentLoaded',(e)=>{
     const usuarioCreado = localStorage.getItem('usuario');
    if (usuarioCreado) {
        usuarioC.textContent = "Bienvenido de nuevo " + usuarioCreado;
        
    }
    

})


formulario.addEventListener('submit',(e)=>{
    e.preventDefault();
    const nombre= inombre.value.trim();

    if (nombre=="") {
        alert("No sea bruto,llene el campo");
        return;
        
    }



    localStorage.setItem('usuario', nombre);

    saludo.textContent = "Bienvenido " + nombre;
    inombre.value="";

});
document.addEventListener('DOMContentLoaded',(e)=>{
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
        saludo.textContent = "Bienvenido de nuevo " + usuarioGuardado;
        
    }
    

});
btnEliminar.addEventListener('click',()=>{
localStorage.removeItem('usuario');
saludo.textContent = "Bienvenido Usuario indefinido" ;

});

