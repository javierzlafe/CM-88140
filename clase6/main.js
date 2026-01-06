//funciones de orden superior



/* 
let frutas = [123,654,789,456,321] */



//foreach()= ejecuta una funcion por cada elemento del array


/* frutas.forEach(     function(fruta){
console.log(fruta * 1.21)


}                 ) */


//map()=  crea un array nuevo, con el resultado de llamar a la funcion por cada elemento


/* let precios= [ 123,654,789,741,258,369,963,852,741]



let balckfryday= precios.map(  (producto)=> producto * 0.8    )

console.log(precios)
console.log(balckfryday)
 */




//find()= se usa para buscar un elemnto en un array DEVUELVE SOLO EL PRIMERO QUE ENCUENTRA.

/* 
let precios= [ 123,654,789,741,258,369,963,852]


const encontrado = precios.find(     (precio)=> precio >654)

console.log(encontrado) */




//filter()=> crea un nuevo arra con TODO lo que coincida con la busqueda que aplicamos

/* let precios= [ 123,654,789,741,258,369,963,852]



const numerosPares = precios.filter(  function(numero){
return numero % 2 !==0
}     )

console.log(numerosPares) */


/* let carrito=[1,2,3,4]


const precioFinal = carrito.reduce(     (acc,val)=> acc+val         )
console.log(precioFinal)


 */




const Producto = function(nombre,precio, stock){
    this.nombre = nombre
    this.precio = precio
    this.stock = stock
}


let producto1 = new Producto("lenovo", 3500000, 20)
let producto2 = new Producto("lenovo pad", 3500000, 20)
let producto3 = new Producto("macbook", 3500000, 20)
let producto4 = new Producto("smartwatch", 3500000, 20)



let lista = [producto1,producto2,producto3 ,producto4]


function filtrarProductos(){

    let palabraClave= prompt("ingresa el producto que buscas").trim().toUpperCase()
    let resultado = lista.filter(     (producto)=> producto.nombre.toUpperCase().includes(palabraClave))

    if(resultado.length >0){
        console.table(resultado)
    }else{
        alert("no hay coincidencias")
    }

}




filtrarProductos()