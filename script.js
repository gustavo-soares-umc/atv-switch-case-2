function processarPagamento() {
  const valorRaw = document.getElementById("valorTotal").value;
  const opcao = document.getElementById("metodo").value;
  const campoRes = document.getElementById("resultado");

  if (valorRaw === "" || parseFloat(valorRaw) <= 0 || opcao === "") {
    campoRes.style.display = "block";
    campoRes.style.backgroundColor = "#ffebee";
    campoRes.style.color = "#c62828";
    campoRes.innerText = "Por favor, preencha o valor e selecione o pagamento.";
    return;
  }

  const valorInicial = parseFloat(valorRaw);
  let valorFinal = 0;
  let descricao = "";

  switch (opcao) {
    case "1":
      valorFinal = valorInicial * 0.9;
      descricao = "Dinheiro/PIX (Desconto de 10%)";
      break;

    case "2":
      valorFinal = valorInicial * 0.95;
      descricao = "Cartão de Débito (Desconto de 5%)";
      break;

    case "3":
      valorFinal = valorInicial;
      descricao = "Cartão de Crédito (Valor Integral)";
      break;

    default:
      campoRes.innerText = "Opção inválida!";
      return;
  }

  campoRes.style.display = "block";
  campoRes.style.backgroundColor = "#e8f5e9";
  campoRes.style.color = "#2e7d32";
  campoRes.innerHTML = `<strong>${descricao}</strong><br>Total a pagar: R$ ${valorFinal.toFixed(2)}`;
}
