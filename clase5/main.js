/* 
function Producto(nombre,importe,stock){
this.nombre = nombre
this.importe = importe
this.stock = stock
this.info = function(){
    console.log(`hola, el producto ${this.nombre} sale ${this.importe} `)
}
}


let producto1 = new Producto("teclado",85000,15)
let producto2 = new Producto("mouse",8000,5)
let producto3 = new Producto("monitor",63000,2)
let producto4 = new Producto("pad",850,25)


console.log(producto2.info()) */





/* class Producto{
    constructor(nombre,importe,stock){
        this.nombre = nombre
        this.importe = importe
        this.stock = stock
    }
}


let producto = new Producto() */




/* 
setItem() permite crear clave y valor 
getItem() permite recuperar clave y valor
removeItem() permite eliminar un valor
clear()  borra todo
*/


let buton= document.getElementById("boton")
let nombre = document.getElementById("inputNombre")
let mail = document.getElementById("inputMail")
let pass =  document.getElementById("inputPass")


buton.addEventListener("click",guardarFormulario)


function guardarFormulario(){

    const datosFormulario ={
        nombre: nombre.value,
        mail: mail.value,
        pass: pass.value,
    
    }
    let resultado= JSON.stringify(datosFormulario)
    console.log(resultado)

    localStorage.setItem("datosFormulario", resultado)
}




function hackearDatos(){
    const datosDelForm= JSON.parse(localStorage.getItem("datosFormulario"))
    inputNombre.value= datosDelForm.nombre
    inputMail.value= datosDelForm.Mail
    inputPass.value = datosDelForm.pass
}


let hack= document.getElementById("boton2")
hack.addEventListener("click", hackearDatos)

