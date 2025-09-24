const usuarioC = document.getElementById('usuarioCreado');

document.addEventListener('DOMContentLoaded',(e)=>{
     const usuarioCreado = localStorage.getItem('usuario');
    if (usuarioCreado) {
        usuarioC.textContent = "Bienvenido de nuevo " + usuarioCreado;
        
    }
    

})