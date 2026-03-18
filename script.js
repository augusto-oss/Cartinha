const botaoNao = document.getElementById("nao");

botaoNao.addEventListener("mouseover", fugir); // PC
botaoNao.addEventListener("touchstart", fugir); // celular

function fugir(){

    const larguraTela = window.innerWidth;
    const alturaTela = window.innerHeight;

    const x = Math.random() * larguraTela;
    const y = Math.random() * alturaTela;

    botaoNao.style.position = "absolute";
    botaoNao.style.left = x + "px";
    botaoNao.style.top = y + "px";
}

const botaoSim = document.getElementById("sim");

botaoSim.addEventListener("click", function() {
    alert("VOcê me ama mesmo ❤️");
});