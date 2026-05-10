const formulario = document.getElementById("formulario");

        formulario.addEventListener("submit", function(event) {

            event.preventDefault();

            // Coleta dos dados do formulário

            let nome = document.getElementById("nome").value;
            let email = document.getElementById("email").value;
            let mensagem = document.getElementById("mensagem").value;

            // Validação dos campos

            if(nome === "" || email === "" || mensagem === "") {
                alert("Preencha todos os campos!");
                return;
            }

            // Validação do e-mail

            if(!email.includes("@") || !email.includes(".")) {
                alert("Digite um e-mail válido!");
                return;
            }

            // Confirmação do envio do formulário

            alert("Mensagem enviada com sucesso!");

            formulario.reset();
        });