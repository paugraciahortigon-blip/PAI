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