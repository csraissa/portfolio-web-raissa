// VALIDAÇÃO DO FORMULÁRIO DE CONTATO
document.getElementById("formContato").addEventListener("submit", function(event) {
    event.preventDefault(); // impede envio real

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    // Validação simples
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    // Simulação de envio
    alert("Mensagem enviada com sucesso!");

    // Limpa os campos
    document.getElementById("formContato").reset();
});
