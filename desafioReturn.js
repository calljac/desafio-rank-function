function calcularRank (vitoria, perda){
    let saldo = vitoria - perda;
    let nivel ;
    
    
        if (vitoria<=10){
        nivel ="ferro"
    }else if (vitoria<=20){
        nivel = "bronze"
    }else if (vitoria <=50){
        nivel = "prata"
    }else if (vitoria<=80){
        nivel ="ouro"
    }else if (vitoria<=90){
        nivel ="diamante"
    } else if (vitoria<=100){
        nivel ="lendario"
    }else if (vitoria<100){
        nivel= "imortal"
    } return {saldo, nivel}
     }
     
     let resultado = calcularRank(78,07)
     
     console.log("O heroi tem de saldo " + resultado.saldo + " esta no nivel de " + resultado.nivel)
     