const URL_API = "https://script.google.com/macros/s/AKfycbzHh29a0d-GwypAElj6P2QXNnNRl0PNC4UwtvWS8CUXwC3ztU7Y9EZopSr8Xj7hhEgD/exec";

document
    .getElementById("formulario")
    .addEventListener("submit", async function (e) {

        e.preventDefault();

        const botao = document.getElementById("btnConfirmar");
        botao.disabled = true;
        botao.innerHTML = "Confirmando...";

        const nome = document.getElementById("nome").value;
        const resposta = document.getElementById("confirmacao").value;

        try {

            await fetch(URL_API, {
                method: "POST",
                body: JSON.stringify({
                    nome: nome,
                    resposta: resposta
                })
            });

            if (resposta === "Sim") {
                window.location.href = "obrigado.html";
            } else {
                window.location.href = "pena.html";
            }

        } catch (erro) {

            alert("Erro ao registrar resposta.");

        }

    });