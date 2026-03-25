let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {
  const input = document.getElementById("inputTarefa");
  const texto = input.value.trim();

  if (texto === "") {
    alert("Digite uma receita ou tarefa!");
    return;
  }

  tarefas.push({ texto, concluida: false });
  input.value = "";

  salvar();
  renderizar();
}

function removerTarefa(index) {
  tarefas.splice(index, 1);
  salvar();
  renderizar();
}

function concluirTarefa(index) {
  tarefas[index].concluida = !tarefas[index].concluida;
  salvar();
  renderizar();
}

function renderizar() {
  const tabela = document.getElementById("tabelaTarefas");
  tabela.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const linha = document.createElement("tr");

    const colunaTexto = document.createElement("td");
    colunaTexto.textContent = tarefa.texto;

    if (tarefa.concluida) {
      colunaTexto.classList.add("concluida");
    }

    const colunaAcoes = document.createElement("td");

    const btnConcluir = document.createElement("button");
    btnConcluir.textContent = "✔";
    btnConcluir.onclick = () => concluirTarefa(index);

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "❌";
    btnRemover.onclick = () => removerTarefa(index);

    colunaAcoes.appendChild(btnConcluir);
    colunaAcoes.appendChild(btnRemover);

    linha.appendChild(colunaTexto);
    linha.appendChild(colunaAcoes);

    tabela.appendChild(linha);
  });
}

renderizar();