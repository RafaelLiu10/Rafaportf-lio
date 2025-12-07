// Alternância de tema claro/escuro
const botaoTema = document.getElementById("temaBtn");
botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // Troca do ícone
    botaoTema.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});


// Validação do formulário de contato
document.getElementById("formContato").addEventListener("submit", function(event) {
    event.preventDefault(); // Impede envio real

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();

    // Verifica se todos os campos estão preenchidos
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    // Validação simples de e-mail
    if (!email.includes("@") || !email.includes(".")) {
        alert("Por favor, insira um email válido!");
        return;
    }

    // Simulação de envio
    alert("Mensagem enviada com sucesso!");

    // Limpando os campos
    document.getElementById("formContato").reset();
});