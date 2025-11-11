class bloques1y2 {
    Fibonacci(objeto){
        let nuevo = 0, a = 0, b = 1, acumula=0, i=0
        for(i;i<objeto;i++){
            nuevo = a+b
            acumula=acumula+a+", "
            a=b
            b=nuevo
        }
        return acumula
    }

    divisores(objeto){
    let acumulada = 0, i=0
        for(i;i<=objeto;i++){
            if(objeto%i === 0){
                acumulada=acumulada+i+", "
            }
        }
        return acumulada
    }

    sumadivisores(objeto){
        let conteo=0, i=0
        for(i;i<=objeto;i++){
            if(objeto%i === 0){
                conteo=conteo+i
            }
        }
    return conteo
    }

    numeroperfecto(objeto){
    let conteo=0
        for(let i=0;i< objeto;i++){
            if(objeto%i === 0){
                conteo = conteo + i
            }
        }
    return conteo
    }

    numerosprimos(objeto){
    let conteo=0
        for(let i=0;i<=objeto;i++){
            if(objeto%i === 0){
                conteo++
            }
        }
        return conteo
    }

    invertirdijitos(objeto){
    let acumula="", ultimo = 0
        for(let num=objeto ; num>0 ; num=(num - ultimo) / 10){
            ultimo = num%10
            acumula = acumula*10 + ultimo
        }
        return acumula
    }

    contardijito(objeto){
    let conteo=0, ultimo=0
    for(let i=objeto;i>0;i=(i-ultimo)/10){
        ultimo = i%10
        conteo++
    }
    return conteo
    }

    factorial(objeto){
    let multi=objeto
    for(let i=1;i<objeto;i++){
        multi=multi*i
    }
    return multi
    }

    sumasucesiva(objeto){
    let suma = 0
    suma = objeto.numero * objeto.veces//
    // for(i=0;i<objeto.veces;i++){
    //     suma=suma+objeto.numero
    // }
    return suma
    }

    restasucesiva(objeto){
        let resta = 0
    for(resta=objeto.numero; resta>=objeto.numero2; resta=resta-objeto.numero2){
        resta = resta
    }
    return resta
    }   
}
function activador1(objeto){
    fib = new bloques1y2(objeto.numero)
    console.log("Serie de fibonacci ("+objeto.numero+" terminos): "+fib.Fibonacci(objeto.numero))
}
// activador1({numero: 8})

function activador2(objeto){
    div = new bloques1y2(objeto.numero)
    console.log("Divisores de "+objeto.numero+": "+div.divisores(objeto.numero))
}
// activador2({numero: 12})

function activador3(objeto){
    suma = new bloques1y2(objeto.numero)
    console.log("Suma de divisores: "+suma.sumadivisores(objeto.numero))
}
// activador3({numero: 12})

function activador4(objeto){
    per = new bloques1y2(objeto.numero)
    if(per.numeroperfecto(objeto.numero) === objeto.numero){
        console.log("el numero "+objeto.numero+" es perfecto")
    }else{
        console.log("el numero "+objeto.numero+" no es perfecto")
    }
}
// activador4({numero: 6})

function activador5(objeto){
    conteo = new bloques1y2(objeto.numero)
    if(conteo.numerosprimos(objeto.numero) === 2){
        console.log("El numero "+objeto.numero+" es primo")
    }else{
        console.log("El numero "+objeto.numero+" no es primo")
    }
}
// activador5({numero: 11})

function activador6(objeto){
    nuevo = new bloques1y2(objeto.numero)
    console.log(objeto.numero+" -> "+nuevo.invertirdijitos(objeto.numero))
}
// activador6({numero: 1234})

function activador7(objeto){
    contar = new bloques1y2(objeto.numero)
    console.log("El numero "+objeto.numero+" tiene "+contar.contardijito(objeto.numero)+" dijitos")
}
// activador7({numero: 9876})

function activador8(objeto){
    fac = new bloques1y2(objeto.numero)
    console.log("Factorial de "+objeto.numero+" = "+fac.factorial(objeto.numero))
}
// activador8({numero: 5})

function activador9(objeto){
    suma = new bloques1y2(objeto)
    console.log("resultado: "+suma.sumasucesiva(objeto))
}
// activador9({numero: 3, veces: 4})

function activador10(objeto){
    sucesion = new bloques1y2(objeto)
    console.log("respuesta final: "+sucesion.restasucesiva)
}
//activador10({numero: 15, numero2: 4})

//===========================================================================================================================================
function Fibonacci2(numero){
    for(c=0;c<numero.length;c++){
        fib = new bloques1y2(numero[c].numero)
        console.log(numero[c].numero+" -> "+fib.Fibonacci(numero[c].numero))
    }
}
//Fibonacci2([{numero: 5}, {numero: 8}, {numero: 10}])

function divisores2(numeros){
    for(c=0;c<numeros.length;c++){
        div = new bloques1y2(numeros[c].numero)
        console.log(numeros[c].numero+" -> "+div.divisores(numeros[c].numero))
    }
}
//divisores2([{numero: 6}, {numero: 10}, {numero: 15}])

function sumadivisores2(numeros){
    for(c=0;c<numeros.length;c++){
        suma = new bloques1y2(numeros[c].numero)
        console.log(numeros[c].numero+" -> "+suma.sumadivisores(numeros[c].numero))
    }
}
//sumadivisores2([{numero: 6}, {numero: 12}, {numero: 28}])

function numeroperfecto2(numeros){
    es=""
    for(c=0;c<numeros.length;c++){
        per = new bloques1y2(numeros[c].numero)
        if(per.numeroperfecto(numeros[c].numero) === numeros[c].numero){
            es = es + numeros[c].numero +", "
        }
    }
    console.log("Numeros perfectos: "+es)
}
//numeroperfecto2([{numero: 6}, {numero: 10}, {numero: 28}, {numero: 30}])

function numerosprimos2(numeros){
    es=""
    for(c=0;c<numeros.length;c++){
        conteo = new bloques1y2(numeros[c].numero)
        if(conteo.numerosprimos(numeros[c].numero) === 2){
            es=es+numeros[c].numero+", "
        }
    }
    console.log("Primos: "+es)
}
//numerosprimos2([{numero: 5}, {numero: 6}, {numero: 7}, {numero: 8}, {numero: 11}])

function invertirdijitos2(numeros){
    for(c=0;c<numeros.length;c++){
        nuevo = new bloques1y2(numeros[c].numero)
        console.log(numeros[c].numero+" -> "+nuevo.invertirdijitos(numeros[c].numero))
    }
}
//invertirdijitos2([{numero: 123}, {numero: 456}, {numero: 780}])

function contardijito2(numeros){
    for(c=0;c<numeros.length;c++){
        contar = new bloques1y2(numeros[c].numero)
        console.log(numeros[c].numero+" -> "+contar.contardijito(numeros[c].numero)+" dijitos")
    }
}
//contardijito2([{numero: 45}, {numero: 678}, {numero: 12345}])

function factorial2(numeros){
    for(c=0;c<numeros.length;c++){
        fac = new bloques1y2(numeros[c].numero)
        console.log(numeros[c].numero+"! = "+fac.factorial(numeros[c].numero))
    }
}
//factorial2([{numero: 3}, {numero: 4}, {numero: 5}])

function sumasucesiva2(numeros){
    for(c=0;c<numeros.length;c++){
        suma = new bloques1y2(numeros[c])
        console.log(numeros[c].numero+" x "+numeros[c].veces+" = "+suma.sumasucesiva(numeros[c]))
    }
}
//sumasucesiva2([{numero: 2, veces: 4},{numero: 3, veces: 4},{numero: 4, veces: 4}])

function restasucesiva2(numeros){
    for(c=0;c<numeros.length;c++){
        sucesion = new bloques1y2(numeros[c])
        console.log(numeros[c].numero+" -> "+sucesion.restasucesiva(numeros[c]))
    }
}
restasucesiva2([{numero: 15, numero2: 4},{numero: 22, numero2: 4},{numero: 30, numero2: 4}])