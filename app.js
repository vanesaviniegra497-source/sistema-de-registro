document.addEventListener("DOMContentLoaded",function(){



console.log("sistema EBAC de registro de alumnos");

var form=document.getElementById("registration-form");
var addbutton=document.getElementById("add-button");
var consultbutton=document.getElementById("consult-button");
var deletebutton=document.getElementById("delete-button");

form.addEventListener("submit",agregarAlumno );

form.style.display="none"; 
addbutton.addEventListener("click",function (event){
  form.style.display="flex";
})

consultbutton.addEventListener("click",consultarRegistros);

deletebutton.addEventListener("click", eliminaralumno);


var registro=[
{ nombre: "Yael Naranjo", edad: "26" ,zonaresidensial : "EdoMex" , nombrePrograma: "Desarrollador" , email: "yaelnaranjo@ebac.mx"},
{ nombre: "Vanesa Molina" , edad: "25" ,zonaresidensial : "EdoMex" , nombrePrograma: "Desarrollador" , email: "vanesamolina@ebac.mx"} ,
{ nombre: "Ana Perez" , edad: "25" , zonaresidensial: "CDMX" , nombrePrograma:"Desarrollador", email:"anakaren@ebac.mx"} ,
{ nombre: "Anthony Viniegra", edad: "24" , zonaresidensial: "EdoMex" , nombrePrograma: "Desarrollador" , email: "anthonyviniegra@ebac.mx"} ,
];

function eliminaralumno(){
  var nombreAelminar =prompt("ingresa el nombre a eliminar");
  registro=registro.filter(alumno => alumno.nombre !== nombreAelminar);
  alert("Alumno"+nombreAelminar+"eliminado del registro");
}

function agregarAlumno(event){

  event.preventDefault();

var nombre = document.getElementById("name-input").value;
var zonaresidensial = document.getElementById ("locality-input").value;
var edad= document.getElementById("age-input").value;
var nombrePrograma = document.getElementById("course-input").value;
var email = document.getElementById("email-input").value;

var nuevoAlumno = {nombre:nombre, edad: edad, zonaresidensial: zonaresidensial, nombrePrograma: nombrePrograma, email:email};

registro.push(nuevoAlumno);

var nombre = document.getElementById("name-input").value="";
var  zonaresidensial= document.getElementById ("locality-input").value="";
var edad= document.getElementById("age-input").value="";
var nombrePrograma = document.getElementById("course-input").value="";
var email = document.getElementById("email-input").value="";

form.style.display="none";
}






function consultarRegistros(){
  console.table(registro);
}

  
}) 