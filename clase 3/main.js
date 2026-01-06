

/* function saludar(){
    let nombre = prompt("ingresa tu nombre")
    alert("bienvenido al sistema "+nombre)
} */



/* function saludo(nombre){
    alert("hola "+nombre)
}


saludo("javi") */





//clasica
/* function sumar (a,b){
    let resultado = a+b
    alert(resultado)

} */

//sumar(15,25)



//funcion anonima

/*  let suma= function(a,b){
    return a+b
}

alert(suma(5,15)) */


//funcion flecha

//let sumar= (a,b)=>a+b



//ejemplo



const IVA= 1.21
function calcularIva(importe){ //creo una funcion con un parametro
    if(parseFloat(importe)){ // convierto el numero a un flotante
        let resultado = importe*IVA
        alert("el importe mas iva es:" + resultado)
    }
}
function calcularPrecioFinal(){
    let precioDelProducto= prompt("ingresa el precio del producto")
    calcularIva(precioDelProducto)
}

calcularPrecioFinal()