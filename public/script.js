var nome = prompt("Qual seu nome? ");
let soma = 0;
let renda = 0;
let quant = 0;
let mensagem = "";
let sobra = 0
do {
    renda = parseFloat(prompt("Qual sua renda mensal? "));
    quant = parseInt(prompt("Quantidade de despesas: [1 - 5]"));    
} while (isNaN(renda) && isNaN(quant))
if (quant < 1){
    quant = 1;
} else if (quant > 5){
    quant = 5;
}

for(let i = 1; i <= quant; i++){
    let valor = parseFloat(prompt(`Despesa ${i}: `));
    soma += valor;
}

if(soma > renda){
    mensagem += "Atenção: você gastou mais do que ganhou.";
 
}else{
    sobra = renda - soma
    if(sobra >= 30/100 * renda){
        mensagem +="Ótimo: boa margem de sobra.";
    }else{
        mensagem +="Ok: dá para melhorar a sobra.";
    }
}

alert(`Nome do usuario: ${nome}\n`+
    `Renda: R$ ${renda.toFixed(2)}\n`+
    `Total de despesas: R$ ${soma.toFixed(2)}\n`+
    `Sobra: R$ ${sobra.toFixed(2)}\n`+
    `${mensagem}`
);

console.log(
    `Nome do usuario: ${nome}\n`+
    `Renda: R$ ${renda.toFixed(2)}\n`+
    `Total de despesas: R$ ${soma.toFixed(2)}\n`+
    `Sobra: R$ ${sobra.toFixed(2)}\n`+
    `${mensagem}`
);