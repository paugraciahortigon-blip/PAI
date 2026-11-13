// 21.1 i 21.2 - Definició i modificació
let taula1 = [];
taula1[0] = "Hola";
taula1[1] = "Adeu";
console.log(taula1);
taula1[2] = "Nom";
console.log(taula1);
taula1[1] = ", ";
console.log(taula1);

// 21.3 - Sumes i undefined
let taula2 = [23, 45, 98, 73];
console.log(taula2[0] + taula2[2]);
taula2[6] = taula2[0] + taula2[2];
console.log(taula2); 

// 21.4 - Doble i triple amb prompt
let num = Number(prompt("Introdueix un número:"));
let taula3 = [num * 2, num * 3];
console.log(taula3);

// 21.5 - Operacions matemàtiques
let n1 = Number(prompt("Número 1:"));
let n2 = Number(prompt("Número 2:"));
let taula4 = [n1 + n2, n1 - n2, n1 * n2, n1 / n2];

// 21.6 - Primera i darrera posició
let taula = [23, 45, 63, 78, 23, 68, 3, 78, 32, 53, 93, 21, 53, 5, 62, 78];
console.log("Primer:", taula[0], "Darrer:", taula[taula.length - 1]);

// 21.7 - Escriure un a un
for (let i = 0; i < taula.length; i++) {
    console.log(taula[i]);
}

// 21.8 - Suma de tots els valors
let suma = 0;
for (let i = 0; i < taula.length; i++) {
    suma += taula[i];
}
console.log("Suma total:", suma);

// 21.9 - Nova taula sumant 25
let taulaMes25 = [];
for (let i = 0; i < taula.length; i++) {
    taulaMes25[i] = taula[i] + 25;
}
console.log(taulaMes25);

// 21.10 - Mitjana
let mitjana = suma / taula.length; // Aprofitem la 'suma' calculada al 21.8
console.log("Mitjana:", mitjana);

// 21.11 - Més gran i més petit
let max = taula[0];
let min = taula[0];
for (let i = 1; i < taula.length; i++) {
    if (taula[i] > max) max = taula[i];
    if (taula[i] < min) min = taula[i];
}
console.log("Màxim:", max, "Mínim:", min);

// 21.12 - Només parells
let parells = [];
for (let i = 0; i < taula.length; i++) {
    if (taula[i] % 2 === 0) {
        parells[parells.length] = taula[i]; // o parells.push(taula[i])
    }
}
console.log(parells);

// 21.13 - Comptar aparicions
let valorCerca = Number(prompt("Quin valor vols comptar?"));
let comptador = 0;
for (let i = 0; i < taula.length; i++) {
    if (taula[i] === valorCerca) comptador++;
}
console.log("Apareix " + comptador + " cops.");

// 21.14 - Suma de dues taules
let arr1 = [1, 2, 3], arr2 = [2, 3, 4];
if (arr1.length === arr2.length) {
    let arr3 = [];
    for (let i = 0; i < arr1.length; i++) {
        arr3[i] = arr1[i] + arr2[i];
    }
    console.log(arr3);
}

// 21.15 - Donar la volta (Reverse manual)
let taulaGirada = [];
for (let i = taula.length - 1; i >= 0; i--) {
    taulaGirada[taulaGirada.length] = taula[i];
}
console.log(taulaGirada);