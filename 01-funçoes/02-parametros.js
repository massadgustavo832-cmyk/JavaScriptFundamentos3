function apreentar(nome){
     console.log("ola,"+ nome );
}

apreentar("massad");


function sistema(nome = "guilherme"){
    console.log("ola,"+ nome );
}
sistema();
sistema("isadora");

function somar(numero1 , numero2) {
    console.log(`${numero1} + ${numero2} = ${numero1 + numero2}`);
}

somar(10,5);