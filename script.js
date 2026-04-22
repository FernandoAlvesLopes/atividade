const api = "http://localhost:3000/avisos";

const contador = document.getElementById("contador");

async function carregarAvisos() {
  try {
    const resposta = await fetch(api);
    const avisos = await resposta.json();

    const lista = document.getElementById("listaAvisos");
    lista.innerHTML = "";

    // Atualiza contador
    contador.textContent = `Total de avisos: ${avisos.length}`;

    // Se não houver avisos
    if (avisos.length === 0) {
      const li = document.createElement("li");
      li.textContent = "Não há avisos cadastrados";
      lista.appendChild(li);
      return;
    }

    // Lista avisos
    avisos.forEach(aviso => {
      const li = document.createElement("li");
      li.textContent = aviso.texto;
      lista.appendChild(li);
    });

  } catch (erro) {
    console.error("Erro ao carregar avisos:", erro);
  }
}

async function criarAviso() {
  const input = document.getElementById("avisoInput");

  if (input.value.trim() === "") {
    alert("Digite um aviso!");
    return;
  }

  try {
    await fetch(api, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        texto: input.value
      })
    });

    input.value = "";
    carregarAvisos();

  } catch (erro) {
    console.error("Erro ao criar aviso:", erro);
  }
}

async function limparAvisos() {
  try {
    await fetch(api, {
      method: "DELETE"
    });

    carregarAvisos();

  } catch (erro) {
    console.error("Erro ao limpar avisos:", erro);
  }
}

// Carrega ao abrir
carregarAvisos();