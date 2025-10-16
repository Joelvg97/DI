function saludar() {
    console.log("Hola, ¿qué tal?");
};

saludar(); 

function crearContador() {
  let contador = 0;
  return {
    suma : function() {
      contador++;
      return contador;
    },
    resta: function() {
      contador--;
      return contador;
    }
  };
}

const{suma, resta} = crearContador();
console.log(suma());
console.log(suma());
console.log(resta());
console.log(resta());