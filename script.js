//var nombre = "MAL";
//var edad = 34;
//var peso = 123;

//console.log("Nombre: ",nombre);
//console.log("Edad: ",edad);
//console.log("Peso: ",peso);

var a = 42;
var b = 12;
var resultado = 0;

console.log(suma(a, b));
console.log(resta(a, b));
console.log(multi(a, b));
console.log(divi(a, b));
/**
 * 
 * @param {number} a 
 * @param {number} b 
 * @param {number} tipoOperacion 
 * @returns 
 */
function operacion (a, b, tipoOperacion){
    if(tipoOperacion===0){
        return suma(a,b);
    }
    else if (tipoOperacion===1){
        return resta(a,b);
    }
    else if (tipoOperacion===2){
        return multi(a,b);
    }
    else if (tipoOperacion===3){
        return divi(a,b);
    }
}

function suma(a,b){
    return (a + b);
}

function resta(a,b){
    return (a - b);
}

function multi(a,b){
    return (a * b)
}

function divi(a, b){
    return (a / b)
}
