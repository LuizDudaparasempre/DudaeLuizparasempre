function mostrarCarta(tipo) {
  let texto = "";

  if (tipo === "amor") {
    texto = "Eu amo seu jeito, seu sorriso, sua força e a forma como você transforma meus dias em algo melhor.";
  }

  if (tipo === "momento") {
    texto = "Meu momento favorito é qualquer momento em que eu esteja do seu lado.";
  }

  if (tipo === "futuro") {
    texto = "Eu imagino uma vida inteira ao seu lado, cheia de amor, conquistas e sonhos realizados juntos.";
  }

  if (tipo === "surpresa") {
    texto = "A maior surpresa da minha vida foi descobrir que uma pessoa tão incrível quanto você existia.";
  }

  if (tipo === "filho") {
    texto = `Filhos,

Hoje seu pai tem 23 anos e sua mãe vai fazer 19 já já. Nós estamos lutando para garantir um futuro brilhante para vocês.

Hoje estamos comemorando nosso primeiro Dia dos Namorados, e essa carta é para vocês e para sua mãe, uma mulher por quem eu me apaixonei e sou completamente doido. Eu faria de tudo para vê-la feliz.

Tenho muito orgulho do que construímos até agora, e vamos construir muito mais para quando vocês chegarem. Vocês terão tudo de bom e terão a melhor mãe do mundo com vocês, e o melhor pai também, sem querer me gabar. ❤️

Eu amo ela de montão e não vejo a hora de vocês aparecerem para amá-la junto comigo.

Teremos um lar cheio de amor, carinho, respeito e muita paz.

Beijos do papai ❤️ e beijos da mamãe ❤️.`;
  }

  document.getElementById("textoCarta").innerHTML = texto.replace(/\n/g, "<br>");
} 

const motivos = [
  "Porque você me faz sorrir mesmo nos dias difíceis.",
  "Porque seu jeito me encanta.",
  "Porque você é minha paz.",
  "Porque você é linda por dentro e por fora.",
  "Porque estar com você deixa tudo melhor.",
  "Porque eu amo conversar com você.",
  "Porque você me inspira a ser melhor.",
  "Porque seu abraço é meu lugar favorito.",
  "Porque você é especial de um jeito único.",
  "Porque eu amo viver essa história com você."
];

function mostrarMotivo() {
  const sorteio = Math.floor(Math.random() * motivos.length);
  document.getElementById("motivo").innerHTML = motivos[sorteio];
}

const perguntas = [
  {
    pergunta: "Onde nós nos vimos pela primeira vez? ❤️",
    opcoes: ["Ponto de ônibus", "Açaí", "Padaria"],
    correta: 1
  },
  {
    pergunta: "Onde tudo começou?",
    opcoes: ["Na escola", "No ponto de ônibus", "No shopping"],
    correta: 1
  },
  {
    pergunta: "Em qual rede social eu tentei te seguir por mais de um mês?",
    opcoes: ["TikTok", "Instagram", "Facebook"],
    correta: 1
  },
  {
    pergunta: "Qual é a cor favorita do Luiz?",
    opcoes: ["Amarelo", "Azul", "Verde"],
    correta: 0
  },
  {
    pergunta: "Quem falou 'eu te amo' primeiro?",
    opcoes: ["Luiz ❤️", "Duda ❤️", "Falamos juntos"],
    correta: 0
  },
  {
    pergunta: "Quem teve a primeira iniciativa?",
    opcoes: ["Luiz ❤️", "Duda ❤️", "Os dois"],
    correta: 1
  },
  {
    pergunta: "Quantos filhos queremos ter?",
    opcoes: ["1", "2", "3"],
    correta: 1
  },
  {
    pergunta: "Em que dia eu te pedi em namoro?",
    opcoes: ["20/12/2025", "21/11/2025", "22/12/2025"],
    correta: 0
  },
  {
    pergunta: "Do que sua mãe me chama?",
    opcoes: ["Luiz", "Canela Seca", "Cigarro Solto"],
    correta: 1
  }
];

let perguntaAtual = 0;
let pontos = 0;

function iniciarQuiz() {
  perguntaAtual = 0;
  pontos = 0;
  mostrarPergunta();
}

function mostrarPergunta() {
  document.getElementById("resultadoQuiz").innerHTML = "";
  document.getElementById("pergunta").innerHTML = perguntas[perguntaAtual].pergunta;

  let html = "";

  perguntas[perguntaAtual].opcoes.forEach(function(opcao, i) {
    html += '<button onclick="responder(' + i + ')">' + opcao + '</button>';
  });

  document.getElementById("respostas").innerHTML = html;
}

function responder(indice) {
  if (indice === perguntas[perguntaAtual].correta) {
    pontos++;
    document.getElementById("resultadoQuiz").innerHTML = "❤️ Acertou!";
  } else {
    document.getElementById("resultadoQuiz").innerHTML = "😅 Errou!";
  }

  perguntaAtual++;

  if (perguntaAtual < perguntas.length) {
    setTimeout(mostrarPergunta, 1000);
  } else {
    setTimeout(mostrarResultado, 1000);
  }
}

function mostrarResultado() {
  document.getElementById("pergunta").innerHTML = "🏆 Resultado Final ❤️";
  document.getElementById("respostas").innerHTML = "";

  let mensagem = "";

  if (pontos <= 3) {
    mensagem = "😅 Você precisa estudar nossa história melhor!";
  } else if (pontos <= 6) {
    mensagem = "❤️ Você conhece bem nossa história!";
  } else {
    mensagem = "👑 Parabéns meu amor! Você sabe tudo sobre nós e desbloqueou meu coração para sempre ❤️<br><br>Seu prêmio é um beijo, um abraço e mais 50 anos ao meu lado 🥰";
  }

  document.getElementById("resultadoQuiz").innerHTML =
    "Você acertou " + pontos + " de " + perguntas.length + " perguntas!<br><br>" + mensagem;
}
let pontosCoracao = 0;

function clicarCoracao() {
  pontosCoracao++;
  document.getElementById("pontosCoracao").innerHTML = pontosCoracao;

  if (pontosCoracao === 10) {
    alert("Você ganhou 10 beijos do Luiz ❤️");
  }

  if (pontosCoracao === 20) {
    alert("Agora ganhou um abraço bem forte 🥰");
  }

  if (pontosCoracao === 30) {
    alert("Parabéns amor, você desbloqueou meu coração para sempre ❤️");
  }
}
const emojis = ["❤️","❤️","🥰","🥰","💍","💍","🌹","🌹"];

let cartas = [...emojis].sort(() => Math.random() - 0.5);

let primeiraCarta = null;
let segundaCarta = null;
let bloqueado = false;
let pares = 0;

function iniciarMemoria() {
  const tabuleiro = document.getElementById("tabuleiro");

  if (!tabuleiro) return;

  tabuleiro.innerHTML = "";
  pares = 0;

  cartas = [...emojis].sort(() => Math.random() - 0.5);

  cartas.forEach((emoji, index) => {
    const botao = document.createElement("button");

    botao.classList.add("carta-memoria");
    botao.innerHTML = "❓";

    botao.onclick = () => virarCarta(botao, emoji);

    tabuleiro.appendChild(botao);
  });
}

function virarCarta(botao, emoji) {
  if (bloqueado || botao.innerHTML !== "❓") return;

  botao.innerHTML = emoji;

  if (!primeiraCarta) {
    primeiraCarta = { botao, emoji };
    return;
  }

  segundaCarta = { botao, emoji };
  bloqueado = true;

  if (primeiraCarta.emoji === segundaCarta.emoji) {
    pares++;

    primeiraCarta = null;
    segundaCarta = null;
    bloqueado = false;

    if (pares === 4) {
      document.getElementById("resultadoMemoria").innerHTML =
        "❤️ Parabéns amor! Você encontrou todos os pares! ❤️";
    }
  } else {
    setTimeout(() => {
      primeiraCarta.botao.innerHTML = "❓";
      segundaCarta.botao.innerHTML = "❓";

      primeiraCarta = null;
      segundaCarta = null;
      bloqueado = false;
    }, 1000);
  }
}

window.onload = function() {
  iniciarMemoria();
};
