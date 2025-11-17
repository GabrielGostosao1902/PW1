var nome = document.querySelector("#txNome")
var sobrenome = document.querySelector("#txSobrenome")
var email = document.querySelector("#txEmail")
var nasc = document.querySelector("#dtNasc")
var fone = document.querySelector("#numFone")
var assunto = document.querySelector("#txAssunto")
var msg = document.querySelector("#txMensagem")

    var btDados = document.querySelector("button")
    var resultado = document.querySelector("#resultado")

btDados.addEventListener("click", exibirDados)

function exibirDados(){

    resultado.innerHTML =`
    
        <div class="itemDados"> <p class="fmtDados"> Nome: ${nome.value} </p> </div>
        <div class="itemDados"> <p class="fmtDados"> Sobrenome: ${sobrenome.value} </p> </div>
        <div class="itemDados"> <p class="fmtDados"> E-mail: ${email.value} </p> </div>
        <div class="itemDados"> <p class="fmtDados"> Data de nascimento: ${nasc.value} </p> </div>
        <div class="itemDados"> <p class="fmtDados"> Número de telefone: ${fone.value} </p> </div>
        <div class="itemDados"> <p class="fmtDados"> Assunto: ${assunto.value} </p> </div>
        <div class="itemDados"> <p class="fmtDados"> Mensagem: ${msg.value} </p> </div>

    `
    
}