//Bloque 1: Ejercicios con objetos individuales.
//Bloque 2:  Colección de Objetos (Listas de Números)

//<[Generar los primeros n términos de la serie de Fibonacci, donde n esta almacenado en el atributo numero.]>
//<[ Serie de Fibonacci para varios objetos]>
//Ejercicio 1(Bloque 1), Ejercicio 1 Arreglo(Bloque 2)

class fibonacci {
Seriefibonacci(n) {
  let a = 0, b = 1;
  const resultado = [];

  for (let i = 0; i < n; i++) {
    resultado.push(a);
    [a, b] = [b, a + b];
  }

  return resultado;
}
SeriefibonacciArreglo(lista){
  const resultados = [];

  for (let i = 0; i < lista.length; i++) {
    let a = 0, b = 1;
    const serie = [];

    for (let j = 0; j < lista[i]; j++) {
      serie.push(a);
      [a, b] = [b, a + b];
    }

    resultados.push(serie);
  }

  return resultados;
}
//const lista = [5, 8, 10];
//console.log(SeriefibonacciArreglo(lista));
}
debugger

const fib = new fibonacci();
console.log(fib.Seriefibonacci(8));
console.log(fib.SeriefibonacciArreglo([ 5, 8, 10]));



//Ejercicio 2 (bloque 1), Ejercicio2 Arreglo(Bloque2)
//<[Divisores de un numero (objeto), mostrar todos los divisores del atributo numero]>

class divisores {
Seriedivisores(objeto) {
    let div = [];
    for (let i = 1; i <= objeto.numero; i++) {
        if (objeto.numero % i === 0) {
            div.push(i);
        }
    }
    return div;
}
SeriedivisoresArreglo(lista) {
  const resultados = [];

  for (let i = 0; i < lista.length; i++) {
    const n = lista[i].numero;
    const div = [];

    for (let j = 1; j <= n; j++) {
      if (n % j === 0) {
        div.push(j);
      }
    }
    resultados.push(div);
  }
  return resultados;
}
//const lista = [{ numero: 6 }, { numero: 10 }, { numero: 15 }];
//console.log(divisoresDesdeArreglo(lista)); */
}
debugger

const div = new divisores();
console.log(div.Seriedivisores({numero: 6}));
console.log(div.SeriedivisoresArreglo([{ numero: 6 }, { numero: 10 }, { numero: 15 }]));


//Ejercicio 3(bloque 1), Ejercicio 3 Arreglo(Bloque 2)
//<[Suma de divisores de un número, Calcular la suma total de los divisores positivos del atributo número]>
//<[Buscar los divisores de numero, sumar todos los divisores encontrados]>

class sumaDivisores {
sumaDivisores(objeto) {
    let sum = 0;
    for (let i = 1; i <= objeto.numero; i++) {
        if (objeto.numero % i === 0) {
            sum += i;
        }
    }
    return sum;
}
sumaDivisoresArreglo(lista) {
    const resultados = [];

    for (let i = 0; i < lista.length; i++) {
        const n = lista[i].numero;
        let sum = 0;

        for (let j = 1; j <= n; j++) {
            if (n % j === 0) {
                sum += j;
            }
        }
        resultados.push(sum);
    }
    return resultados;
}
//const lista = [{ numero: 6 }, { numero: 12 }, { numero: 28 }];
//console.log(sumaDivisoresArreglo(lista));
}
debugger

const sum = new sumaDivisores();
console.log(sum.sumaDivisores({numero: 6}));
console.log(sum.sumaDivisoresArreglo([{ numero: 6 }, { numero: 12 }, { numero: 28 }]));


//Ejercicio 4 (bloque 1), Ejercicio 4 Arreglo(Bloque 2)
//<[ Verificar si el número de un objeto es perfecto.Comprobar si el atributo numero es perfecto.]>

class perfecto {
Serieperfecto(n) {
    let sum = 0;
    for (let i = 1; i < n; i++) {
        if (n % i === 0) {
            sum += i;
        }
    }
    if (sum === n) {
        console.log("El número " + n + " es perfecto.");
    } else {
        console.log("El número " + n + " no es perfecto.");
    }
    return sum;
}
SerieperfectoArreglo(lista) {
    const resultados = [];
    for (let i = 0; i < lista.length; i++) {
        const n = lista[i].numero;
        let sum = 0;

        for (let j = 1; j < n; j++) {
            if (n % j === 0) {
                sum += j;
            }
        }
        if (sum === n) {
            resultados.push("El número " + n + " es perfecto.");
        } else {
            resultados.push("El número " + n + " no es perfecto.");
        }
    }
    return resultados;
}
}
debugger

const perf = new perfecto();
console.log(perf.Serieperfecto(6));
console.log(perf.SerieperfectoArreglo([{ numero: 6 }, { numero: 12 }, { numero: 28 }]));


//Ejercicio 5 (Bloque 1), Ejercicio 5 arreglo(Bloque 2)
//<[Verificar si el número es primo, Determinar si el atributo numero solo tiene dos divisores: 1 y el mísmo.]>

class Primo {
Serieprimo(n) {
    let div = 0;
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            div++;
        }
    }
    if (div === 2) {
        console.log("El número " + n + " es primo.");
    } else {
        console.log("El número " + n + " no es primo.");
    }
    return div;
}
SerieprimoArreglo(lista) {
    const resultados = [];
    for (let i = 0; i < lista.length; i++) {
        const n = lista[i].numero;
        let div = 0;

        for (let j = 1; j <= n; j++) {
            if (n % j === 0) {
                div++;
            }
        }
        if (div === 2) {
            resultados.push("El número " + n + " es primo.");
        } else {
            resultados.push("El número " + n + " no es primo.");
        }
    }
    return resultados;
}
}
debugger

const prim = new Primo();
console.log(prim.Serieprimo(11));
console.log(prim.SerieprimoArreglo([{ numero: 6 }, { numero: 12 }, { numero: 28 }]));


//Ejercicio 6(Bloque 1), Ejercicio 6 Arreglo(Bloque 2)
//<[Invertir los digitos de un numero, mostrar el numero invertido, 1. Tomar el último dígito con % 10 2.Formar el nuevo número multiplicando por 10 y sumando 3.Dividir entre 10 hasta llegar a 0.]>

class invertidos {
Serieinvertir(objeto) {
    let num = objeto.numero;
    let invertido = 0;
    while (num > 0) {
        invertido = (invertido * 10) + (num % 10);
        num = parseInt(num / 10);
    }
    return invertido;
}
SerieinvertirArreglo(lista) {
    const resultados = [];
    for (let i = 0; i < lista.length; i++) {
        let n = lista[i].numero;
        let invertido = 0;
        while (n > 0) {
            invertido = (invertido * 10) + (n % 10);
            n = parseInt(n / 10);
        }
        resultados.push(invertido);
    }
    return resultados;
}
//console.log(SerieinvertirArreglo([{ numero: 1234 }, { numero: 5678 }, { numero: 9012 }]));
}
debugger

const inv = new invertidos();
console.log(inv.Serieinvertir({numero: 1234}));
console.log(inv.SerieinvertirArreglo([{ numero: 1234 }, { numero: 5678 }, { numero: 9012 }]));


//Ejercicio 7(Bloque1),Ejercicio 7 Arreglo(bloque 2)
//<[Contar digitos de un numero, contar la cantidad de dígitos que tiene el atributo numero.]>
class contarDigitos {
contarDigitos(objeto) {
    let num = objeto.numero;
    let count = 0;
    while (num > 0) {
        count++;
        num = parseInt(num / 10);
    }
    return count;
}
contarDigitosArreglo(lista) {
    const resultados = [];
    for (let i = 0; i < lista.length; i++) {
        let num = lista[i].numero;
        let count = 0;
        while (num > 0) {
            count++;
            num = parseInt(num / 10);
        }
        resultados.push(count);
    }
    return resultados;
    }
}
debugger

const cont = new contarDigitos();
console.log(cont.contarDigitos({numero: 1234}));
console.log(cont.contarDigitosArreglo([{ numero: 45 }, { numero: 678 }, { numero: 12345 }]));


//Ejercicio 8 (Bloque 1), Ejercicio 8 Arreglo(Bloque 2)
//<[Factorial de un número, calcular el factorial del atributo numero.]>

class factorial {
factorial(objeto) {
    let num = objeto.numero;
    let fact = 1;
    for (let i = 1; i <= num; i++) {
        fact *= i;
    }
    return fact;
}
factorialArreglo(lista) {
    const resultados = [];
    for (let i = 0; i < lista.length; i++) {
        let num = lista[i].numero;
        let fact = 1;
        for (let i = 1; i <= num; i++) {
            fact *= i;
        }
        resultados.push(fact);
    }
    return resultados;
}
}
debugger

const fact = new factorial();
console.log(fact.factorial({numero: 5}));
console.log(fact.factorialArreglo([{ numero: 3 }, { numero: 4 }, { numero: 5 }]));


//Ejercicio 9(Bloque 1), Ejercicio Arreglo(Bloque 2)
//<[Sumas sucesivas, Realizar sumas repetidas entre el atributo numero y veces.]>
class sumasSucesivas {
sumasSucesivas(objeto) {
    let sum = 0;
    for (let i = 0; i < objeto.veces; i++) {
        sum += objeto.numero;
    }
    return sum;
}
sumasSucesivasArreglo(lista) {
    const resultados = [];
    for (let i = 0; i < lista.length; i++) {
        let sum = 0;
        for (let j = 0; j < lista[i].veces; j++) {
            sum += lista[i].numero;
        }
        resultados.push(sum);
    }
    return resultados;
} 
}
debugger

const sum2 = new sumasSucesivas();
console.log(sum2.sumasSucesivas({numero: 3, veces: 4}));
console.log(sum2.sumasSucesivasArreglo([{ numero: 2, veces: 4 }, { numero: 3, veces: 4 }, { numero: 4, veces: 4 }]));


//Ejercicio 10 (Bloque 1), Ejercicio 10 Arreglo(Bloque 2)
//<[Restar un número (numero2) repetidamente al atributo numero hasta llegar a 0 o menos.]>
class restar {
restar(objeto) {
    let num = objeto.numero;
    let num2 = objeto.numero2;
    while (num >=  num2 && num > 0) {
        num -= num2;
    }
    return num;
}
restarArreglo(lista) {
    const resultados = [];
    for (let i = 0; i < lista.length; i++) {
        let num = lista[i].numero;
        let num2 = lista[i].numero2;
        while (num >= num2 && num > 0) {
            num -= num2;
        }
        resultados.push(num);
    }
    return resultados;
}
}
debugger

const rest = new restar();
console.log(rest.restar({numero: 15, numero2: 4}));
console.log(rest.restarArreglo([{ numero: 15, numero2: 4 }, { numero: 22, numero2: 4 }, { numero: 30, numero2: 4 }]));