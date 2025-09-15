// Ejercicio 1
//Crear un arreglo de nombres a partir del siguiente input:
let input = [
  { name: "John", age: 21, city: "New York" },
  { name: "Mike", age: 28, city: "Moscow" },
  { name: "Danny", age: 30, city: "London" },
  { name: "Lisa", age: 26, city: "Paris" },
  { name: "Sophie", age: 19, city: "Berlin" },
];

// const names = input.map((index) => index.name);

// console.log(names);

// Ejercicio 2
// Crear un arreglo de nombres a partir del arreglo anterior pero solo para las
// personas mayores de 20 años y menores de 29.
// filter para que se cumpla la condición age >20 && age <29
// map para crear el nuevo arreglo solo con los nombres

const filteredNames = (pepito) => {
  return pepito
    .filter((item) => item.age > 20 && item.age < 29)
    .map((item) => item.name);
};
console.log(filteredNames(input));

// otra opción

const filteredNames2 = input
  .filter((item) => item.age > 20 && item.age < 29)
  .map((item) => item.name);

console.log(filteredNames2);

//Ejercicio 3
// Dado un arreglo de objetos de países que poseen dos propiedades: name y
//population, ordenarlos de mayor a menor en cuanto a su población utilizando la
//función de arreglo sort().
//Ejemplo de un objeto del arreglo: { name: Argentina, population: 458100000}

// creamos el arreglo de objetos

let countries = [
  { name: "Argentina", population: 458100000 },
  { name: "France", population: 65000000 },
  { name: "Germany", population: 85000000 },
];

// utilizar .sort() para ordenar los elementos del array original

console.log(countries.sort((a, b) => b.population - a.population));
