let nome1 = "Lucas"
let idade1 = 20
let isStudying = true

let texto = if(isStudying === true){
    texto = null
} else  {
    texto = "não"
}

function FrazeInicial() = {
    return `Olá, meu nome é ${nome1} minha idade é ${idade1} e eu ${texto} estou estudando `
}

console.log(FrazeInicial())
"""