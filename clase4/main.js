




/* let frutas = ["manzana", "pera", "banana", "sandia"]  //ELEMENTO
//indice          0         1        2         3


console.log(frutas[0])
console.log(frutas[1])
console.log(frutas[2])


let frutaPreferida= frutas[3]


alert(frutaPreferida)

 */



/* 
let array1=[1,2,3,4,5]
            0,1,2,3,4


let array2=[6,7,8,9,10]


alert(array1[3]+array2[2]) 

array1[4]=16 */

/* 
let numeros = [  12,13,14,15] */
//indice           0  1  2  3




/* let numeros= ["manzana", "pera", "banana", "sandia",12,45,78,98,65,32,65,54,879,82,15,4,54,54]


for(let i=0;i<numeros.length;i++){
    console.log(numeros[i])
}

 */


/* 
let precios = [12,65,89,135,746,54]



function descuentos(){

let dia = new Date()

if(dia == "monday"){
    descuentolunes()
}


}



function descuentolunes(){

    for(let i=0;i<precios.length;i++){
        console.log(precios[i]*0.85)
}

} */


let frutas = ["manzana", "pera", "banana", "sandia"]


//push()= agrega un elemento nuevo al final de array

/* console.log(frutas)
frutas.push("kiwi")


console.log(frutas)
 */


//pop()= eliminar el ultimo elemento del array

/* frutas.pop()
console.log(frutas)
 */

//shift()= eliminar el primer elemento
/* frutas.shift()
console.log(frutas)
 */

//unshift()= agrega un elemento al principio

/* frutas.unshift("melon")
console.log(frutas) */



//slice()= retorna una copia de una parte del array, sin tener en cuenta
//el ultimo indice que pasamos

/* const copia = frutas.slice(0,2)
console.log(copia)
 */


//concat() une uno o mas array


/* 
let perros= ["puqui", "orejas", "negrito"]
let gatos= ["mishi", "salem", "garfield"]

let mascotas = gatos.concat(perros)


console.log(mascotas) */



//indexOf()= retorna la posicion de un elemento especifico
//si no existe el elemento, retorna -1

/* let nombres=["ana","javi","dani","luciano"]

console.log(nombres.indexOf("sonia"))

function agregarProducto(){
    let producto= prompt("producto a agregar")

    if(producto != -1){
        alert("el producto ya esxiste")
    }


    nombre= promt("ingresa el nuevo producto")

} */


//includes() me permite saber si existe o no el ELEMENTO dentro de un array

/* let nombres=["ana","javi","dani","luciano"]

console.log(nombres.includes("luciano"))
 */

//-------------------------------------------------



//                      OBJETOS


/* let persona1= {
    //clave:valor
    nombre:"luciano",
    apellido: "farias",
    ciudad: "rosario"
}

let persona2={
    nombre:"daniel",
    apellido: "botta",
    ciudad: "peru"
}


let persona3={
    nombre:"ana",
    apellido: "elizalde",
    ciudad: "lincoln"
}



let personas=[persona1,persona2,persona3]



for(let i=0;i<personas.length;i++){
    console.log(personas[i].nombre + " vive en " + personas[i].ciudad)
}
 */

//for of


//for(variable of iterable)


/* let remeras = [
    {id:1, color:"rojo"},
    {id:2, color:"azul"},
    {id:3, color:"amarillo"},
    {id:4, color:"blanco"},
    {id:5, color:"negro"},
]


for(const remera of remeras){
    console.log(remera.color + remera.id)
}
 */




let productos= []


function agregar(){
    let producto = prompt("agregar producto")

    if(producto != ""){
        productos.push(producto)
        console.log(productos)
    } 
}


agregar()