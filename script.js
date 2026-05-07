const input = document.getElementById("input");
const btn = document.getElementById("btn");
const lista = document.getElementById("lista");

let tarefas = [];

carregar();

btn.addEventListener("click", adicionarTarefa);

function adicionarTarefa() {
  const texto = input.value.trim();

  if (texto === "") return;

  const tarefa = {
    texto: texto,
    concluida: false
  };

  tarefas.push(tarefa);

  salvar();

  input.value = "";

  mostrarTarefas();
}

function mostrarTarefas() {
  lista.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span style="text-decoration:${tarefa.concluida ? "line-through" : "none"}">
        ${tarefa.texto}
      </span>
      <button onclick="removerTarefa(${index})">❌</button>
    `;

    li.addEventListener("click", () => {
      tarefa.concluida = !tarefa.concluida;
      salvar();
      mostrarTarefas();
    });

    lista.appendChild(li);
  });
}

function removerTarefa(index) {
  tarefas.splice(index, 1);
  salvar();
  mostrarTarefas();
}

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function carregar() {
  const dados = localStorage.getItem("tarefas");

  if (dados) {
    tarefas = JSON.parse(dados);
    mostrarTarefas();
  }
}