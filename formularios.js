// 1. Operaciones básicas
alert("Ejercicio 1: Operaciones básicas");

let a = Number(prompt("Ingrese el primer número:"));
let b = Number(prompt("Ingrese el segundo número:"));

console.log("Suma:", a + b);
console.log("Resta:", a - b);
console.log("Multiplicación:", a * b);
console.log("División:", b !== 0 ? a / b : "No se divide entre 0");
console.log("Módulo:", b !== 0 ? a % b : "No existe");
console.log("Potencia:", a ** b);

// 2. Área de cuadrado, rectángulo, triángulo y círculo
alert("Ejercicio 2: Áreas");

let lado = Number(prompt("Ingrese el lado del cuadrado:"));
console.log("Área del cuadrado:", lado * lado);

let baseR = Number(prompt("Base del rectángulo:"));
let alturaR = Number(prompt("Altura del rectángulo:"));
console.log("Área del rectángulo:", baseR * alturaR);

let baseT = Number(prompt("Base del triángulo:"));
let alturaT = Number(prompt("Altura del triángulo:"));
console.log("Área del triángulo:", (baseT * alturaT) / 2);

let radio = Number(prompt("Radio del círculo:"));
console.log("Área del círculo:", Math.PI * radio * radio);

// 3 y 4. Promedio de 3 materias y aprobación
alert("Ejercicio 3 y 4: Promedio y aprobación");

let ing = Number(prompt("Ingrese nota de inglés:"));
let mat = Number(prompt("Ingrese nota de matemática:"));
let len = Number(prompt("Ingrese nota de lengua:"));

let promedio = (ing + mat + len) / 3;
console.log("Promedio:", promedio);

if (promedio >= 7) {
    console.log("Estado: Aprobado");
} else {
    console.log("Estado: Reprobado");
}

// 5. Clasificación de notas
alert("Ejercicio 5: Clasificación de notas");

if (promedio === 10) {
    console.log("Satisfactorio (beca) y aprueba");
} else if (promedio >= 8 && promedio <= 9.99) {
    console.log("Muy buena y aprueba");
} else if (promedio >= 7 && promedio <= 7.99) {
    console.log("Buena y aprueba");
} else {
    console.log("Regular y reprueba");
}

// 6. Área y perímetro de figuras + hipotenusa
alert("Ejercicio 6: Área, perímetro e hipotenusa");

let opcion = prompt("Elija figura: cuadrado, rectangulo, triangulo, circulo");

opcion = opcion.toLowerCase();

if (opcion === "cuadrado") {
    let l = Number(prompt("Lado:"));
    console.log("Área:", l * l);
    console.log("Perímetro:", l * 4);

} else if (opcion === "rectangulo") {
    let b = Number(prompt("Base:"));
    let h = Number(prompt("Altura:"));
    console.log("Área:", b * h);
    console.log("Perímetro:", 2 * (b + h));

} else if (opcion === "triangulo") {
    let b = Number(prompt("Base:"));
    let h = Number(prompt("Altura:"));
    console.log("Área:", (b * h) / 2);
    console.log("Hipotenusa:", Math.sqrt(b * b + h * h));

} else if (opcion === "circulo") {
    let r = Number(prompt("Radio:"));
    console.log("Área:", Math.PI * r * r);
    console.log("Perímetro:", 2 * Math.PI * r);

} else {
    console.log("Opción no válida");
}

// 7. Tabla de multiplicar
alert("Ejercicio 7: Tabla de multiplicar");

let numeroTabla = Number(prompt("Ingrese un número:"));

for (let i = 1; i <= 10; i++) {
    console.log(`${numeroTabla} x ${i} = ${numeroTabla * i}`);
}

// 8. Mostrar un arreglo
alert("Ejercicio 8: Mostrar un arreglo");

let arreglo1 = [10, 20, 30, 40, 50];
console.log("Arreglo:", arreglo1);

// 9. Función verificarPar
alert("Ejercicio 9: Verificar par o impar");

function verificarPar() {
    let num = Number(prompt("Ingrese un número:"));
    if (num % 2 === 0) {
        console.log(num, "es par");
    } else {
        console.log(num, "es impar");
    }
}

verificarPar();

// 10. Arreglo con 5 frutas
alert("Ejercicio 10: Frutas");

let frutas = ["Manzana", "Pera", "Banano", "Piña", "Uva"];

frutas.forEach(f => console.log(f));

// 11. Arreglo de números y suma
alert("Ejercicio 11: Suma de arreglo");

let nums = [3, 6, 8, 10, 12];
let suma = 0;

nums.forEach(n => suma += n);

console.log("Suma total:", suma);

// 12. Buscar estudiante en arreglo
alert("Ejercicio 12: Buscar estudiante");

let estudiantes = ["Ana", "Luis", "Maria", "Carlos", "Elena"];
let buscar = prompt("Ingrese un nombre:");

if (estudiantes.includes(buscar)) {
    console.log(buscar, "sí está en la lista");
} else {
    console.log(buscar, "no está en la lista");
}

// 13. Número mayor de un arreglo
alert("Ejercicio 13: Número mayor");

let numeros = [12, 45, 7, 23, 89, 2];
console.log("Mayor:", Math.max(...numeros));

// 14. Arreglo invertido
alert("Ejercicio 14: Arreglo invertido");

let arregloInverso = [1, 2, 3, 4, 5];
console.log("Original:", arregloInverso);
console.log("Invertido:", arregloInverso.reverse());
