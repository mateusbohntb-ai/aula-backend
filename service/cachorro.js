export function somar(numero1,numero2){
    
    if(isNaN(numero1)||isNaN(numero2)){
        throw new Error("favor informar numero")
    }
    
    
    
    return numero1 + numero2
}

export function dividir(numero1,numero2){
    if(isNaN(numero1)||isNaN(numero2)){
        throw new Error("Favor informar números")
    }
    
    if(numero2==0){
        throw new Error("Não é possivel dividir por 0")
    }
    return numero1/numero2
}


