//primero nos aseguramos de que la consola funciona.
console.log("hola");

//generar una clase en <ul> con createAtribute
const ul =document.querySelector("ul")
const atributo = document.createAttribute("id");
atributo.value= "lista";
ul.setAttributeNode(atributo);

//vamos a generar 2 <li> en el html

const lista =document.getElementById("lista");//estamos capturando el id="lista"

const li = document.createElement("li"); //creamos una lista y la guardamos
const li2 = document.createElement("li");//creamos otra lista y la guardamos

//vamos a generar 2 textos
const texto= document.createTextNode("Hola esto es la lista 1")
const texto2= document.createTextNode("Hola esto es la lista 2")

//vamos a añadir el texto al las li
li.appendChild(texto);
li2.appendChild(texto2);

//vamos a añadir las li al ul principal

ul.appendChild(li)
ul.appendChild(li2) 


// //INTENTANDO CON FUNCIONES (no pude)
// //creamos el id
// const ul =document.querySelector("ul")
// const atributo = document.createAttribute("id");
// atributo.value= "lista";
// ul.setAttributeNode(atributo);

// //capturamos ese id del <ul>
// const lista =document.getElementById("lista");//estamos capturando el id="lista"

// //creamos la función
// function addList(){
//     lista.innerHTML += "<li>Estoy probando con una función</li>"
// }


//BIS

const tareas = ["comprar","barrer","alimentar gato","colada"];

for(let tarea of tareas){ //a cada tarea
    const li3 = document.createElement("li");//vamos a hacer una lista
    const textito =document.createTextNode(tarea) //vamos a hacer un texto que va acontener el nombre de la tarea de tareas
    lista.append(li3);
    li3.appendChild(textito) //estamos metiendo ese textito en cada lista
}


