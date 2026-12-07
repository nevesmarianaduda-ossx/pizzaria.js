alert("Bem-vindo à Pizzaria!");

let nome = prompt("Digite seu nome:");

if (nome === null || nome.trim() === "") {
    alert("Pedido cancelado.");
} else {

    let tamanho = "";
    let preco = 0;

    // 1. Escolha do tamanho
    let opcaoTamanho = prompt(
        "Escolha o tamanho da pizza:\n" +
        "1 - Pequena (R$ 30,00)\n" +
        "2 - Média (R$ 45,00)\n" +
        "3 - Grande (R$ 60,00)\n" +
        "4 - Família (R$ 80,00)"
    );

    switch (opcaoTamanho) {
        case "1":
            tamanho = "Pequena";
            preco = 30;
            break;
        case "2":
            tamanho = "Média";
            preco = 45;
            break;
        case "3":
            tamanho = "Grande";
            preco = 60;
            break;
        case "4":
            tamanho = "Família";
            preco = 80;
            break;
        default:
            alert("Tamanho inválido!");
            break;
    }

    if (preco > 0) {

        // 2. Escolha do sabor
        let sabor = "";
        let acrescimo = 0;

        let opcaoSabor = prompt(
            "Escolha o sabor:\n" +
            "1 - Muçarela (R$ 0,00)\n" +
            "2 - Calabresa (R$ 0,00)\n" +
            "3 - Frango com catupiry (+ R$ 5,00)\n" +
            "4 - Portuguesa (+ R$ 8,00)"
        );

        switch (opcaoSabor) {
            case "1":
                sabor = "Muçarela";
                acrescimo = 0;
                break;
            case "2":
                sabor = "Calabresa";
                acrescimo = 0;
                break;
            case "3":
                sabor = "Frango com catupiry";
                acrescimo = 5;
                break;
            case "4":
                sabor = "Portuguesa";
                acrescimo = 8;
                break;
            default:
                alert("Sabor inválido!");
                break;
        }

        if (sabor !== "") {

            // 3. Adicionais
            let borda = confirm("Deseja borda recheada por R$ 10,00?");
            let refrigerante = confirm("Deseja refrigerante por R$ 8,00?");

            let total = preco + acrescimo;

            if (borda) {
                total += 10;
            }

            if (refrigerante) {
                total += 8;
            }

            // 4. Forma de recebimento
            let entrega = prompt(
                "Como deseja receber?\n" +
                "1 - Retirar no estabelecimento\n" +
                "2 - Entrega em domicílio (+ R$ 7,00)"
            );

            let endereco = "";
            let taxa = 0;
            let recebimento = "";

            switch (entrega) {
                case "1":
                    recebimento = "Retirada";
                    break;
                case "2":
                    recebimento = "Entrega";
                    taxa = 7;
                    endereco = prompt("Digite seu endereço completo:");
                    break;
                default:
                    alert("Opção inválida!");
                    break;
            }

            if (entrega === "1" || (entrega === "2" && endereco && endereco.trim() !== "")) {

                total += taxa;

                // 5. Forma de pagamento
                let pagamento = prompt(
                    "Escolha a forma de pagamento:\n" +
                    "1 - PIX (10% de desconto)\n" +
                    "2 - Dinheiro (5% de desconto)\n" +
                    "3 - Cartão de débito (sem alteração)\n" +
                    "4 - Cartão de crédito (+3%)"
                );

                let formaPagamento = "";
                let desconto = 0;
                let acrescimoPagamento = 0;

                switch (pagamento) {
                    case "1":
                        formaPagamento = "PIX";
                        desconto = total * 0.10;
                        break;
                    case "2":
                        formaPagamento = "Dinheiro";
                        desconto = total * 0.05;
                        break;
                    case "3":
                        formaPagamento = "Cartão de débito";
                        break;
                    case "4":
                        formaPagamento = "Cartão de crédito";
                        acrescimoPagamento = total * 0.03;
                        break;
                    default:
                        alert("Pagamento inválido!");
                        break;
                }

                if (formaPagamento !== "") {

                    // 6. Cálculo final
                    let subtotal = total;
                    let valorFinal = subtotal - desconto + acrescimoPagamento;

                    // 7. Resumo do pedido
                    let resumo =
                        "RESUMO DO PEDIDO\n\n" +
                        "Cliente: " + nome + "\n" +
                        "Tamanho: " + tamanho + "\n" +
                        "Sabor: " + sabor + "\n" +
                        "Borda recheada: " + (borda ? "Sim" : "Não") + "\n" +
                        "Refrigerante: " + (refrigerante ? "Sim" : "Não") + "\n" +
                        "Recebimento: " + recebimento + "\n" +
                        (entrega === "2" ? "Endereço: " + endereco + "\n" : "") +
                        "Pagamento: " + formaPagamento + "\n\n" +
                        "Subtotal: R$ " + subtotal.toFixed(2) + "\n" +
                        "Desconto: R$ " + desconto.toFixed(2) + "\n" +
                        "Acréscimo: R$ " + acrescimoPagamento.toFixed(2) + "\n" +
                        "TOTAL: R$ " + valorFinal.toFixed(2) +
                        "\n\nDeseja confirmar o pedido?";

                    let confirmar = confirm(resumo);

                    if (confirmar) {
                        alert("Pedido realizado com sucesso! Obrigado pela preferência, " + nome + "!");
                    } else {
                        alert("Pedido cancelado!");
                    }
                }
            } else {
                alert("Recebimento ou endereço inválido. Pedido não finalizado.");
            }
        }
    }
}
