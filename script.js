
const oldTestament = [
  { question: "Quem construiu a arca?", answers: [{ text: "Noé", correct: true }, { text: "Moisés", correct: false }, { text: "Abraão", correct: false }, { text: "Davi", correct: false }] },
  { question: "Quem foi lançado na cova dos leões?", answers: [{ text: "Daniel", correct: true }, { text: "José", correct: false }, { text: "Elias", correct: false }, { text: "Davi", correct: false }] },
  { question: "Quem libertou o povo de Israel do Egito?", answers: [{ text: "Moisés", correct: true }, { text: "Josué", correct: false }, { text: "Davi", correct: false }, { text: "Salomão", correct: false }] },
  { question: "Quem foi engolido por um grande peixe?", answers: [{ text: "Jonas", correct: true }, { text: "Pedro", correct: false }, { text: "José", correct: false }, { text: "Paulo", correct: false }] },
  { question: "Quem foi o primeiro homem criado por Deus?", answers: [{ text: "Adão", correct: true }, { text: "Caim", correct: false }, { text: "Abraão", correct: false }, { text: "Noé", correct: false }] },
  { question: "Quem recebeu os 10 mandamentos?", answers: [{ text: "Moisés", correct: true }, { text: "Josué", correct: false }, { text: "Arão", correct: false }, { text: "Elias", correct: false }] },
  { question: "Qual rei pediu sabedoria a Deus?", answers: [{ text: "Salomão", correct: true }, { text: "Davi", correct: false }, { text: "Saul", correct: false }, { text: "Ezequias", correct: false }] },
  { question: "Quem foi vendido como escravo pelos irmãos?", answers: [{ text: "José", correct: true }, { text: "Esaú", correct: false }, { text: "Isaque", correct: false }, { text: "Jacó", correct: false }] },
  { question: "Quem matou Golias?", answers: [{ text: "Davi", correct: true }, { text: "Saul", correct: false }, { text: "Elias", correct: false }, { text: "Josué", correct: false }] },
  { question: "Quem interpretou os sonhos do faraó?", answers: [{ text: "José", correct: true }, { text: "Daniel", correct: false }, { text: "Moisés", correct: false }, { text: "Ezequiel", correct: false }] },
  { question: "Quem era irmão de Moisés e ajudou a libertar os israelitas?", answers: [{ text: "Arão", correct: true }, { text: "Josué", correct: false }, { text: "Calebe", correct: false }, { text: "Davi", correct: false }] },
  { question: "Quem foi a mãe de Samuel?", answers: [{ text: "Ana", correct: true }, { text: "Sara", correct: false }, { text: "Rebeca", correct: false }, { text: "Raquel", correct: false }] },
  { question: "Qual profeta desafiou os profetas de Baal?", answers: [{ text: "Elias", correct: true }, { text: "Isaías", correct: false }, { text: "Jeremias", correct: false }, { text: "Ezequiel", correct: false }] },
  { question: "Quem foi o último juiz de Israel antes dos reis?", answers: [{ text: "Samuel", correct: true }, { text: "Gideão", correct: false }, { text: "Sansão", correct: false }, { text: "Elias", correct: false }] },
  { question: "Quem foi chamado o amigo de Deus?", answers: [{ text: "Abraão", correct: true }, { text: "Isaac", correct: false }, { text: "Jacó", correct: false }, { text: "Davi", correct: false }] },
  { question: "Quem recebeu a promessa de que seria pai de muitas nações?", answers: [{ text: "Abraão", correct: true }, { text: "Isaque", correct: false }, { text: "Jacó", correct: false }, { text: "Moisés", correct: false }] },
  { question: "Quem interpretou sonhos e se tornou governador do Egito?", answers: [{ text: "José", correct: true }, { text: "Daniel", correct: false }, { text: "Moisés", correct: false }, { text: "Ezequiel", correct: false }] },
  { question: "Quem construiu o Templo em Jerusalém?", answers: [{ text: "Salomão", correct: true }, { text: "Davi", correct: false }, { text: "Ezequias", correct: false }, { text: "Josias", correct: false }] },
  { question: "Quem escreveu muitos dos Salmos?", answers: [{ text: "Davi", correct: true }, { text: "Salomão", correct: false }, { text: "Moisés", correct: false }, { text: "Isaías", correct: false }] },
  { question: "Quem foi lançado no poço pelos irmãos e depois se tornou governador do Egito?", answers: [{ text: "José", correct: true }, { text: "Esaú", correct: false }, { text: "Jacó", correct: false }, { text: "Daniel", correct: false }] },
  { question: "Quem foi o profeta que subiu ao céu em um redemoinho?", answers: [{ text: "Elias", correct: true }, { text: "Eliseu", correct: false }, { text: "Isaías", correct: false }, { text: "Jeremias", correct: false }] },
  { question: "Quem dividiu o Mar Vermelho?", answers: [{ text: "Moisés", correct: true }, { text: "Josué", correct: false }, { text: "Elias", correct: false }, { text: "Davi", correct: false }] },
  { question: "Quem recebeu o nome de Israel?", answers: [{ text: "Jacó", correct: true }, { text: "Isaque", correct: false }, { text: "Abraão", correct: false }, { text: "Esaú", correct: false }] },
  { question: "Quem construiu a torre que queria alcançar o céu?", answers: [{ text: "Ninguém específico", correct: true }, { text: "Noé", correct: false }, { text: "Salomão", correct: false }, { text: "Moisés", correct: false }] },
  { question: "Quem era conhecido como o profeta chorão?", answers: [{ text: "Jeremias", correct: true }, { text: "Isaías", correct: false }, { text: "Ezequiel", correct: false }, { text: "Daniel", correct: false }] },
  { question: "Quem foi transformado em estátua de sal?", answers: [{ text: "A esposa de Ló", correct: true }, { text: "Sara", correct: false }, { text: "Raquel", correct: false }, { text: "Ester", correct: false }] },
  { question: "Quem foi o juiz famoso pela força sobre-humana?", answers: [{ text: "Sansão", correct: true }, { text: "Samuel", correct: false }, { text: "Gideão", correct: false }, { text: "Elias", correct: false }] },
  { question: "Quem foi o rei que pediu para matar Davi?", answers: [{ text: "Saul", correct: true }, { text: "Salomão", correct: false }, { text: "Ezequias", correct: false }, { text: "Josias", correct: false }] },
  { question: "Quem foi a rainha que salvou seu povo?", answers: [{ text: "Ester", correct: true }, { text: "Rute", correct: false }, { text: "Sara", correct: false }, { text: "Rebeca", correct: false }] },
  { question: "Quem foi o profeta levado pelo vento ao céu?", answers: [{ text: "Elias", correct: true }, { text: "Eliseu", correct: false }, { text: "Jeremias", correct: false }, { text: "Isaías", correct: false }] },
 
];



const newTestament = [
  { question: "Qual foi o primeiro milagre de Jesus?", answers: [{ text: "Transformar água em vinho", correct: true }, { text: "Curar um cego", correct: false }, { text: "Andar sobre as águas", correct: false }, { text: "Ressuscitar Lázaro", correct: false }] },
  { question: "Quem traiu Jesus por 30 moedas de prata?", answers: [{ text: "Judas", correct: true }, { text: "Pedro", correct: false }, { text: "João", correct: false }, { text: "Tiago", correct: false }] },
  { question: "Em que cidade Jesus nasceu?", answers: [{ text: "Belém", correct: true }, { text: "Jerusalém", correct: false }, { text: "Nazaré", correct: false }, { text: "Roma", correct: false }] },
  { question: "Quem negou Jesus três vezes?", answers: [{ text: "Pedro", correct: true }, { text: "Judas", correct: false }, { text: "Tomé", correct: false }, { text: "Paulo", correct: false }] },
  { question: "Qual apóstolo era cobrador de impostos?", answers: [{ text: "Mateus", correct: true }, { text: "Pedro", correct: false }, { text: "João", correct: false }, { text: "Lucas", correct: false }] },
  { question: "Quem batizou Jesus?", answers: [{ text: "João Batista", correct: true }, { text: "Pedro", correct: false }, { text: "Paulo", correct: false }, { text: "Tiago", correct: false }] },
  { question: "Quem foi ressuscitado por Jesus?", answers: [{ text: "Lázaro", correct: true }, { text: "Jairo", correct: false }, { text: "Saulo", correct: false }, { text: "José", correct: false }] },
  { question: "Em qual cidade Jesus cresceu?", answers: [{ text: "Nazaré", correct: true }, { text: "Belém", correct: false }, { text: "Jerusalém", correct: false }, { text: "Cafarnaum", correct: false }] },
  { question: "Qual discípulo duvidou da ressurreição de Jesus?", answers: [{ text: "Tomé", correct: true }, { text: "Pedro", correct: false }, { text: "João", correct: false }, { text: "Tiago", correct: false }] },
  { question: "Quem escreveu a maior parte das cartas do Novo Testamento?", answers: [{ text: "Paulo", correct: true }, { text: "Pedro", correct: false }, { text: "João", correct: false }, { text: "Mateus", correct: false }] },
  { question: "Quantos apóstolos Jesus escolheu?", answers: [{ text: "12", correct: true }, { text: "10", correct: false }, { text: "7", correct: false }, { text: "14", correct: false }] },
  { question: "Quem foi apedrejado e se tornou o primeiro mártir cristão?", answers: [{ text: "Estevão", correct: true }, { text: "Pedro", correct: false }, { text: "Tiago", correct: false }, { text: "Paulo", correct: false }] },
  { question: "Quem pregou principalmente aos gentios?", answers: [{ text: "Paulo", correct: true }, { text: "Pedro", correct: false }, { text: "João", correct: false }, { text: "Mateus", correct: false }] },
  { question: "Quem era irmão de Pedro e também apóstolo?", answers: [{ text: "André", correct: true }, { text: "Tiago", correct: false }, { text: "João", correct: false }, { text: "Bartolomeu", correct: false }] },
  { question: "Quem foi chamado de 'discípulo amado'?", answers: [{ text: "João", correct: true }, { text: "Pedro", correct: false }, { text: "Tiago", correct: false }, { text: "Tomé", correct: false }] },
  { question: "Qual discípulo foi pescador antes de seguir Jesus?", answers: [{ text: "Pedro", correct: true }, { text: "Mateus", correct: false }, { text: "André", correct: false }, { text: "Tiago", correct: false }] },
  { question: "Quem foi transformado na estrada de Damasco?", answers: [{ text: "Saulo/Paulo", correct: true }, { text: "Pedro", correct: false }, { text: "João", correct: false }, { text: "Tomé", correct: false }] },
  { question: "Quem curou um coxo na porta do templo?", answers: [{ text: "Pedro", correct: true }, { text: "Paulo", correct: false }, { text: "João", correct: false }, { text: "Tiago", correct: false }] },
  { question: "Qual evento marca o início da igreja cristã?", answers: [{ text: "Pentecostes", correct: true }, { text: "Ressurreição", correct: false }, { text: "Batismo de Jesus", correct: false }, { text: "Última Ceia", correct: false }] },
  { question: "Quem escreveu o livro de Apocalipse?", answers: [{ text: "João", correct: true }, { text: "Pedro", correct: false }, { text: "Paulo", correct: false }, { text: "Tiago", correct: false }] },
  { question: "Quem foi o jovem rico que seguiu Jesus?", answers: [{ text: "Nenhum", correct: true }, { text: "Judas", correct: false }, { text: "Mateus", correct: false }, { text: "Pedro", correct: false }] },
  { question: "Quem multiplicou os pães e peixes?", answers: [{ text: "Jesus", correct: true }, { text: "Pedro", correct: false }, { text: "Paulo", correct: false }, { text: "João", correct: false }] },
  { question: "Quem foi crucificado entre dois ladrões?", answers: [{ text: "Jesus", correct: true }, { text: "Barrabás", correct: false }, { text: "Pedro", correct: false }, { text: "João", correct: false }] },
  { question: "Quem foi jogado na prisão e libertado por um anjo?", answers: [{ text: "Pedro", correct: true }, { text: "Paulo", correct: false }, { text: "Estevão", correct: false }, { text: "João", correct: false }] },
  { question: "Quem escreveu o Evangelho de Mateus?", answers: [{ text: "Mateus", correct: true }, { text: "João", correct: false }, { text: "Pedro", correct: false }, { text: "Lucas", correct: false }] },
  { question: "Quem escreveu o Evangelho de Lucas?", answers: [{ text: "Lucas", correct: true }, { text: "Mateus", correct: false }, { text: "João", correct: false }, { text: "Pedro", correct: false }] },
  { question: "Quem escreveu o Evangelho de João?", answers: [{ text: "João", correct: true }, { text: "Mateus", correct: false }, { text: "Lucas", correct: false }, { text: "Pedro", correct: false }] },
  { question: "Quem batizou o eunuco etíope?", answers: [{ text: "Filippo", correct: true }, { text: "Paulo", correct: false }, { text: "Pedro", correct: false }, { text: "João", correct: false }] },
  { question: "Quem foi lançado na prisão por pregar?", answers: [{ text: "Paulo e Silas", correct: true }, { text: "Pedro", correct: false }, { text: "João", correct: false }, { text: "Estevão", correct: false }] },
  { question: "Quem fugiu da cidade de Damasco?", answers: [{ text: "Paulo", correct: true }, { text: "Pedro", correct: false }, { text: "João", correct: false }, { text: "Estevão", correct: false }] },
  
];




const menu = document.getElementById("menu");
const quiz = document.getElementById("quiz");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestions = [];
let currentQuestionIndex = 0;
let correctCount = 0;

document.getElementById("old").addEventListener("click", () => startGame(oldTestament));
document.getElementById("new").addEventListener("click", () => startGame(newTestament));

function startGame(questionsArray) {
  menu.classList.add("hidden");
  quiz.classList.remove("hidden");
  correctCount = 0;
  currentQuestionIndex = 0;
  currentQuestions = shuffle(questionsArray).slice(0,5); // 5 perguntas
  nextButton.style.display = "none";
  showQuestion();
}

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function showQuestion() {
  resetState();
  const currentQuestion = currentQuestions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

 // embaralhar respostas
const shuffledAnswers = shuffle(currentQuestion.answers);

shuffledAnswers.forEach(answer => {
  const button = document.createElement("button");
  button.textContent = answer.text;
  button.classList.add("answer-btn");
  button.addEventListener("click", () => selectAnswer(button, answer.correct));
  answerButtons.appendChild(button);
});

}

function resetState() {
  nextButton.style.display = "none";
  while(answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(button, correct) {
  const allButtons = document.querySelectorAll(".answer-btn");
  allButtons.forEach(btn => btn.disabled = true); // desativa todos

  if(correct) {
    button.classList.add("correct");
    correctCount++;
  } else {
    button.classList.add("incorrect");

    // MOSTRAR RESPOSTA CORRETA
    const currentQuestion = currentQuestions[currentQuestionIndex];
    currentQuestion.answers.forEach(ans => {
      if(ans.correct) {
        const correctButton = Array.from(allButtons).find(b => b.textContent === ans.text);
        if(correctButton) {
          correctButton.classList.add("correct"); // destaca a correta
        }
      }
    });
  }

  nextButton.style.display = "block"; // mostra próxima
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if(currentQuestionIndex < currentQuestions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  questionElement.innerHTML = `🎯 Fim da rodada!<br>
    ✅ Acertos: <b>${correctCount}</b><br>
    ❌ Erros: <b>${currentQuestions.length - correctCount}</b><br><br>
    <small>Desenvolvido por: João Eduardo Geraldi</small>`;
  nextButton.textContent = "Voltar ao menu";
  nextButton.style.display = "block";
  nextButton.onclick = () => {
    quiz.classList.add("hidden");
    menu.classList.remove("hidden");
    nextButton.onclick = null;
  };
 // Registro do Service Worker (mantém offline)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(reg => console.log('✅ Service Worker registrado com sucesso!', reg))
      .catch(err => console.log('❌ Erro ao registrar o Service Worker:', err));
  });
}

}

