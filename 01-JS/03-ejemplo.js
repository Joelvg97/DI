let persona = {
    nombre: "Joel",
    edad: 18,
    ciudad: "Madrid"
};
console.log(persona);
console.table(persona);
console.log(typeof persona);

console.log(persona.nombre);
console.log(persona["edad"])

persona.edad = 19;
persona["ciudad"] = "Barcelona";
console.log(persona);
delete persona.ciudad;
console.log(persona);