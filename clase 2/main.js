/* let nombre = "javier" //podemos cambiarle el valor
const apellido = "gimenez"  //no se puede cambiar el valor

let ingreso = prompt("ingresa algo")

alert(ingreso.toLowerCase())


let booleano = true

let numero1 = 5
let numero2 = 10

let resultado = numero1 > numero2 */




//si(pasa esto){ hace esto}



/* let nombre = prompt("ingresa tu ombre")

if(nombre.toLowerCase() == "javier"){
    alert("hola juan")
} */



/* 
= DECLARAR
== COMPARAR
=== COMPARAR ESTRICTAMENTE
*/



/* let plata = true

if(plata===true){
    alert("retiro existoso de 16.000 dolares")
}else{
    alert("no tiene plata tiene que tlabaja")
} */


/* let saldo = prompt("ingresa tu saldo")

if(saldo > 1000){
    alert("toma tus mil dolares")
}else{
    alert(" no tenes saldo suficiente")
}
 */


/* let saldo = 5000;
let retiro = prompt("ingrese monto a retirar");
if (saldo >= retiro) {
alert("retiro exitoso") } 
else { 
alert("no tenes saldo suficiente ")}

 */


/* let retiro = prompt("Ingrese el monto a retirar:")
let saldo = 1000
if(retiro <= saldo){
    alert("Toma tus " + retiro + "USD")
} else {
    alert ("No tenes saldo")
} */




/* 
alert( "vendo algo, escucho ofertas")

let ofertaBase= 2000
let ofertaDelUsuario = prompt("ingresa tu oferta")


if(ofertaDelUsuario >= ofertaBase){
    alert("gracias por tu compra")
}else if(ofertaDelUsuario >= 1500 && ofertaDelUsuario<1999 ){
    alert("estirate un poco mas")
}else if(ofertaDelUsuario > 1000 && ofertaDelUsuario <1500){
    alert("amigo sos un rata")
}else{
    alert("no me sirve")
}

alert("valor"+ ofertaBase)
 */


//  se cumple este || se cumple este
// se cumple este && se cumple este



//estructura del for
//desde;hasta;como incremento




/* for(let i =0; i<=5; i++){
    console.log("estoy iterando "+ i)

}


if(ofertaDelUsuario >= ofertaBase){
    alert("gracias por tu compra")
}else if(ofertaDelUsuario >= 1500 && ofertaDelUsuario<1999 ){
    alert("estirate un poco mas")
}else if(ofertaDelUsuario > 1000 && ofertaDelUsuario <1500){
    alert("amigo sos un rata")
}else{
    alert("no me sirve")
} */




//while


/* let contador = 7

while(contador <5){
    console.log("imprimo algo en consola" + contador)
    contador ++
}
 */



//do-while


/* let contador= 6

do{
    console.log( "el valor del contador es "+contador)
    contador++

}while(contador <5)
 */



/* let color = prompt("ingresa tu color")


switch(talle){
case "blanco":
    alert("elegiste " +color)
    break;
case "azul":
    alert("elegiste"+ color)
    break;
case "rojo":
    alert("elegiste" + color)
    break;
default:
    alert("no tenemos ese color")
} */