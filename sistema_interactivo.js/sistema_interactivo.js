//ENTRADA DE DATOS DEL USUARIO.

//solicitar nombre del usuario.
let name = prompt("Please, enter your name: ");

// solicitar la edad del usuario.
let ageInput = prompt("please, enter your age: ");

//VALIDACIÒN DE EDAD

//Convertir la entrada de edad 
let edad = Number(ageInput);

//Validar Si la edad es un nùmero
if (isNaN(age)) {
    console.error("ERROR: please, enter an valid age");
} else {

    // Mostrar mensaje segun la edad
    if (age < 18) {
    alert(`Hola ${name}, eres menor de edad. 
        ¡Sigue aprendiendo y disfrutando del código!`);
    } else {
    alert(`Hola ${name}, eres mayor de edad. 
        ¡Prepárate para grandes oportunidades en el mundo de la programación!`);
    }
}

//Mensaje adicional de la consola para confirmar ejecucion.
console.log("Programa ejecutado correctamente");



