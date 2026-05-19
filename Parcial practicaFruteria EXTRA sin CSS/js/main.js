let misFrutas = [
    {id: 1, nombre: 'anana', precio: 100, dir_img: 'img/anana.jpg'},
    {id: 2, nombre: 'manzana', precio: 200, dir_img: 'img/manzana.jpg'},
    {id: 3, nombre: 'naranja', precio: 60, dir_img: 'img/naranja.jpg'},
    {id: 4, nombre: 'pera', precio: 150, dir_img: 'img/pera.jpg'},
    {id: 5, nombre: 'pomelo-amarillo', precio: 180, dir_img: 'img/pomelo-amarillo.jpg'},
    {id: 6, nombre: 'pomelo-rojo', precio: 170, dir_img: 'img/pomelo-rojo.jpg'},
    {id: 7, nombre: 'sandia', precio: 300, dir_img: 'img/sandia.jpg'}
    
]

function imprimirDatosAlumno(){
    // creamos el alumno
    const alumno = {
        dni: '112233445566', 
        nombre: 'Mauro', 
        apellido: 'Sommacal',
        // imprime por consola
        saludoConsola(){
            console.log(`Hola soy ${this.nombre} ${this.apellido}`);
        },
        // imprime en el nav/div
        saludoDiv(){
            let divNombre = document.getElementsByClassName('nombreAlumno')[0];
            divNombre.innerHTML = `<hr>${this.nombre} + ${this.apellido} <hr>`
        }
    };
    alumno.saludoConsola();
    alumno.saludoDiv();
    
    // imprime en el nav
}

function imprimirFrutas(){

    misFrutas.forEach(fruta => {
        crearHtmlFruta(fruta)
    });
}

function crearHtmlFruta (fruta){
    let contenedorProductos = document.getElementsByClassName('contenedor-productos')[0];
    contenedorProductos.innerHTML += `
        <div class="card-producto">
            <img src="${fruta.dir_img}" alt="${fruta.nombre}">
            <h3>${fruta.nombre}</h3>
            <p>$${fruta.precio}</p>
            <button>Agregar al carrito</button>
        </div>`

}




// Funcion que llama otras funciones al cargar la pagina
function init(){
    imprimirDatosAlumno();
    imprimirFrutas();
}
// Ejecucion de las demas funciones
init();