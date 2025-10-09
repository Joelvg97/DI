1. Declara una variable nombre y asígnale tu nombre. Muestra su valor en consola.

```js
let nombre = "Joel";
console.log(nombre);
```

2. Declara una constante PI con el valor 3.1416. Intenta reasignarla y observa el error.

```js
const PI = 3.1416;
PI = 3.14;
console.log(PI);
```

3. Declara una variable edad sin asignarle valor. Luego asígnale un número y muestra el resultado.

```js
let edad;
edad = 22;
console.log(edad);
```

Tipos de datos
4. Crea variables de tipo string, number, boolean, null y undefined. Imprime cada una junto con typeof.

```js
let cadena = "Hola, mundo!";
let numero = 42;
let booleano = true;
let nulo = null;
let indefinido;
console.log(cadena, typeof cadena);
console.log(numero, typeof numero);
console.log(booleano, typeof booleano);
console.log(nulo, typeof nulo);
console.log(indefinido, typeof indefinido);
```

5. Convierte un número a cadena usando String() y una cadena a número usando Number().

```js
let num = 123;
let numtoStr = String(num);
let str = "456";
let strtoNum = Number(str);
```

Objetos
6. Crea un objeto persona con propiedades: nombre, edad, ciudad

```js
let persona = {
nombre: "Joel",
edad: 22,
ciudad: "Langreo"
};
```

7. Accede a las propiedades usando dot notation y bracket notation.

```js
console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.ciudad);
```

8. Añade una nueva propiedad profesión al objeto persona.

```js
persona.profesion = "SAP ABAP Developer";
console.log(persona.profesion);
```

9. Usa desestructuración para extraer nombre y edad en variables e imprímelas.

```js
let { nombre: nombrePersona, edad: edadPersona } = persona;
console.log(nombrePersona, edadPersona);
```

Funciones
10. Crea una función saludar(nombre) que devuelva "Hola, nombre".

```js
const saludar = (nombre) => "Hola, " + nombre;
```

11. Crea una función sumar(a, b) que devuelva la suma de dos números.

```js
const sumar = (a, b) => a + b;
```

12. Escribe una función flecha que multiplique dos números.

```js
const multiplicar = (a, b) => a * b;
```

13. Crea una función esMayorDeEdad(edad) que devuelva true si es mayor o igual a 18.

```js
const esMayorDeEdad = (edad) => edad >= 18;
```

Arrays y métodos básicos
14. Declara un array con al menos 5 nombres de personas.

```js
let nombres = ["Ana", "Luis", "Carlos", "Marta", "Sofía"];
```

15. Añade un nuevo nombre al final del array.

```js
nombres.push("Elena");
```

16. Elimina el primer nombre del array.

```js
nombres.shift();
```

17. Busca si existe un nombre concreto con includes().

```js
let existeLuis = nombres.includes("Luis");
```

18. Ordena el array de forma ascendente y descendente.

```js
let arrayAscendente = [...nombres].sort();
let arrayDescendente = [...nombres].sort().reverse();
```

19. Desestructuración de arrays.

```js
let frutas = ["manzana", "pera", "plátano", "naranja"];
let [fruta1, fruta2, ...resto] = frutas;
```

20. Intercambia los valores de dos variables usando desestructuración.

```js
let a = 1;
let b = 2;
[a, b] = [b, a];
```

21. Extrae el color azul del array anidado.

```js
let colores = ["rojo", ["verde", "azul", "amarillo"]];
let [array1, array2] = colores;
let azul = array2[1];
console.log(azul);
```

Recorrido de arrays con for
22. Crea un array con los números del 1 al 5 y muéstralos con un for clásico.

```js
let numeros = [1,2,3,4,5];
for (let i = 0; i < numeros.length; i++) {
console.log(numeros[i]);
}
```

23. Recorre el array con for...of.

```js
for (const numero of numeros) {
console.log(numero);
}
```

24. Recorre el array con for...in.

```js
for (const numero in numeros) {
if (!Object.hasOwn(object, numero)) continue;
const element = object[numero];
}
```

25. Recorre el array ["HTML", "CSS", "JavaScript", "React"] e imprime "Posición X: Valor Y".

```js
let lenguajes = ["HTML", "CSS", "JavaScript", "React"];
for(let i = 0; i < lenguajes.length; i++) {
console.log(`Posición ${i} Valor ${lenguajes[i]}`);
}
```

26. Recorre el array al revés (for con decremento).

```js
for(let i = lenguajes.length - 1; i >= 0; i--) {
console.log(`Posición ${i} Valor ${lenguajes[i]}`);
}
```

Recorridos con forEach, filter y map
27. Recorrer el array ["Ana", "Luis", "Marta", "Pedro"] con forEach e imprime un saludo.

```js
let nombres2 = ["Ana", "Luis", "Marta", "Pedro"];
nombres2.forEach(nombre => console.log(`Hola, ${nombre}`));
```

28. Array de números [2,4,6,8] y usa forEach para mostrar el doble de cada número.

```js
let numeros2 = [2,4,6,8];
numeros2.forEach(numero => console.log(numero * 2));
```

29. Usa filter para obtener números mayores que 10.

```js
let numeros3 = [5, 12, 8, 130, 44];
let mayoresQueDIez = numeros3.filter(numero => numero > 10);
console.log(mayoresQueDIez);
```

30. Filtra nombres que empiecen por "A".

```js
let nombres3 = ["Ana", "Alberto", "Bea", "Carlos"];
let empiezanConA = nombres3.filter(nombre => nombre.startsWith("A"));
console.log(empiezanConA);
```

31. Filtra edades >= 18.

```js
let edades = [15, 18, 21, 12, 30];
let mayoresDeEdad = edades.filter(edad => edad >= 18);
console.log(mayoresDeEdad);
```

32. Elevar al cubo cada número con map.

```js
let numeros4 = [1, 2, 3, 4, 5];
let numerosAlCuadrado = numeros4.map(numero => Math.pow(numero, 3));
console.log(numerosAlCuadrado);
```

33. Calcular precios con IVA 21%.

```js
let precios = [10, 20, 30];
let preciosConIva = precios.map(precio => precio + ((precio*21)/100));
console.log(preciosConIva);
```

34. Pasar a mayúsculas cada lenguaje.

```js
let lenguajes2 = ["html", "css", "javascript"];
let lenguejes3Mayus = lenguajes2.map(lenguaje => lenguaje.toUpperCase());
console.log(lenguejes3Mayus);
```

35. Filtrar pares y multiplicar por 10.

```js
let numeros5 = [3, 8, 12, 5, 7, 20];
let numerosPares = numeros5.filter(numero => (numero % 2)==0);
let paresX10 = numerosPares.map(numero => numero * 10);
console.log(numerosPares, paresX10);
```

36. Filtra alumnos aprobados y muestra sus nombres.

```js
let alumnos = [
{ nombre: "Ana", nota: 7 },
{ nombre: "Luis", nota: 4 },
{ nombre: "Marta", nota: 9 }
];
let aprobados = alumnos.filter(alumno => alumno.nota>=5);
console.log(aprobados);

let soloNombres = aprobados.map(alumno => alumno.nombre);
console.log(soloNombres);

let nombresAprobados = soloNombres.forEach(nombre => {
console.log(`Alumno aprobado: ${nombre}`);
});
```

Exportaciones e importaciones
37. Exportar constantes y funciones.

```js
export const NOMBRE_APP = "MiAplicacion";
export const VERSION = "1.0.0";
export const AUTOR = "Tu Nombre";

export function areaCirculo(radio) { return Math.PI * radio * radio; }
export function areaCuadrado(lado) { return lado * lado; }

export function sumar(a, b) { return a + b; }
export function restar(a, b) { return a - b; }
export function multiplicar(a, b) { return a * b; }
export function dividir(a, b) { return a / b; }

export const PERSONA1 = "Carlos";
export const PERSONA2 = "María";
export const PERSONA3 = "Lucía";

export default function saludar(nombre) { console.log(`Hola, ${nombre}!`); }

export const APP_NAME = "SuperApp";
export function mayusculas(texto) { return texto.toUpperCase(); }
export default function obtenerPrimero(array) { return array[0]; }
```

38. Importar módulos.

```js
import { NOMBRE_APP, VERSION, AUTOR } from "./constantes.js";
import { sumar, restar, multiplicar, dividir } from "./operaciones.js";
import saludar from "./saludos.js";
import obtenerPrimero, { APP_NAME, mayusculas } from "./utils.js";
import { areaCirculo as circulo, areaCuadrado as cuadrado } from "./matematicas.js";
import * as Personas from "./personas.js";
```

Ejercicios finales
39. Mostrar información de la app y operaciones.

```js
console.log("Nombre de la app:", NOMBRE_APP);
console.log("Versión:", VERSION);
console.log("Autor:", AUTOR);

console.log("Suma:", sumar(5, 3));
console.log("Resta:", restar(10, 4));
console.log("Multiplicación:", multiplicar(6, 2));
console.log("División:", dividir(8, 2));

saludar("Joel Veiga");

console.log("App:", APP_NAME);
console.log("Mayúsculas:", mayusculas("hola mundo"));
console.log("Primer elemento:", obtenerPrimero(["uno", "dos", "tres"]));

console.log("Área del círculo (r=5):", circulo(5));
console.log("Área del cuadrado (l=4):", cuadrado(4));

console.log("Personas:", Personas.PERSONA1, Personas.PERSONA2, Personas.PERSONA3);
```