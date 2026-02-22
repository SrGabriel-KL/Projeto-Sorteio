function gerarNumero() {

    const min = Math.ceil(document.querySelector(".input-min").value);
    const max = Math.floor(document.querySelector(".input-max").value);

    if (!min || !max || min >= max) {
        mostrarResultado("Valores inválidos ❌");
        return;
    }

    const result = Math.floor(Math.random() * (max - min + 1)) + min;

    mostrarResultado(result);
}

function mostrarResultado(texto) {
    document.getElementById("resultado-texto").innerText = texto;
    document.getElementById("resultado-modal").style.display = "flex";
}

function fecharModal() {
    document.getElementById("resultado-modal").style.display = "none";
}