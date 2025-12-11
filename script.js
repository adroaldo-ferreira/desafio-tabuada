let questoes = [];
let questaoAtual = 0;
let acertos = 0;
let tempoRestante = 60;
let jogoAtivo = true;

function gerarQuestoes() {
  questoes = [];
  const usadas = new Set();
  while (questoes.length < 10) {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const chave = `${a}-${b}`;
    if (!usadas.has(chave)) {
      usadas.add(chave);
      questoes.push({ a, b, resposta: a * b });
    }
  }
  exibirQuestao();
}

function exibirQuestao() {
  if (questaoAtual < questoes.length && jogoAtivo) {
    const q = questoes[questaoAtual];
    document.getElementById("questao").textContent = `${q.a} × ${q.b} = ?`;
    document.getElementById("atual").textContent = questaoAtual + 1;
    document.getElementById("resposta").value = "";
    document.getElementById("resposta").focus();
    document.getElementById("feedback").classList.remove("show");
  }
}

function verificar() {
  if (!jogoAtivo) return;

  const resposta = parseInt(document.getElementById("resposta").value);
  const feedback = document.getElementById("feedback");

  if (isNaN(resposta)) {
    feedback.textContent = "Digite um número!";
    feedback.className = "resultado show incorreto";
    return;
  }

  if (resposta === questoes[questaoAtual].resposta) {
    acertos++;
    feedback.textContent = "✅ Correto!";
    feedback.className = "resultado show correto";
  } else {
    feedback.textContent = `❌ Errado! A resposta é ${questoes[questaoAtual].resposta}`;
    feedback.className = "resultado show incorreto";
  }

  questaoAtual++;
  setTimeout(() => {
    if (questaoAtual >= questoes.length) {
      finalizarJogo();
    } else {
      exibirQuestao();
    }
  }, 1500);
}

function iniciarCronometro() {
  setInterval(() => {
    if (tempoRestante > 0 && jogoAtivo) {
      tempoRestante--;
      document.getElementById("timer").textContent = tempoRestante;
    } else if (tempoRestante === 0 && jogoAtivo) {
      finalizarJogo();
    }
  }, 1000);
}

function finalizarJogo() {
  jogoAtivo = false;
  document.getElementById("jogo").style.display = "none";
  document.getElementById("final").classList.add("show");
  document.getElementById("acertos").textContent = acertos;
  const erros = 10 - acertos;
  document.getElementById("erros").textContent = erros;
}

document.getElementById("resposta").addEventListener("keypress", (e) => {
  if (e.key === "Enter") verificar();
});

gerarQuestoes();
iniciarCronometro();
