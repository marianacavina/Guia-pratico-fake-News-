const questions = [
    {
        question: "Qual é a melhor forma de verificar uma notícia?",
        answers: [
            { text: "Compartilhar sem ler", correct: false },
            { text: "Conferir a fonte e datas", correct: true },
            { text: "Acreditar apenas no título", correct: false },
            { text: "Verificar só pelo WhatsApp", correct: false }
        ]
    },
    {
        question: "O que são fake news?",
        answers: [
            { text: "Notícias falsas ou enganosas", correct: true },
            { text: "Notícias apenas de jornais impressos", correct: false },
            { text: "Artigos científicos revisados", correct: false },
            { text: "Conteúdos de redes sociais sempre confiáveis", correct: false }
        ]
    },
    {
        question: "Uma notícia sem autor confiável é:",
        answers: [
            { text: "Provavelmente confiável", correct: false },
            { text: "Suspeita de ser fake news", correct: true },
            { text: "Sempre verdadeira", correct: false },
            { text: "Irrelevante", correct: false }
        ]
    },
    {
        question: "Qual destas é uma prática segura?",
        answers: [
            { text: "Checar a notícia em sites de fact-checking", correct: true },
            { text: "Acreditar no compartilhamento viral", correct: false },
            { text: "Verificar apenas pelo título chamativo", correct: false },
            { text: "Ignorar datas de publicação", correct: false }
        ]
    },
    {
        question: "Notícias com imagens manipuladas podem ser consideradas:",
        answers: [
            { text: "Fake news", correct: true },
            { text: "Sempre verdadeiras", correct: false },
            { text: "Fotos de família", correct: false },
            { text: "Conteúdo seguro", correct: false }
        ]
    },
    {
        question: "Antes de compartilhar algo, você deve:",
        answers: [
            { text: "Ler e verificar informações", correct: true },
            { text: "Apenas confiar na fonte", correct: false },
            { text: "Compartilhar rapidamente", correct: false },
            { text: "Ignorar notícias curtas", correct: false }
        ]
    },
    {
        question: "Fake news podem ser compartilhadas por:",
        answers: [
            { text: "Qualquer pessoa, mesmo sem perceber", correct: true },
            { text: "Apenas jornalistas", correct: false },
            { text: "Sites oficiais sempre confiáveis", correct: false },
            { text: "Somente redes sociais antigas", correct: false }
        ]
    },
    {
        question: "Um título sensacionalista é um sinal de:",
        answers: [
            { text: "Notícia potencialmente falsa", correct: true },
            { text: "Notícia totalmente confiável", correct: false },
            { text: "Conteúdo educativo", correct: false },
            { text: "Informação científica", correct: false }
        ]
    },
    {
        question: "Verificar múltiplas fontes ajuda a:",
        answers: [
            { text: "Confirmar a veracidade da informação", correct: true },
            { text: "Ignorar a notícia", correct: false },
            { text: "Aumentar o número de compartilhamentos", correct: false },
            { text: "Só confundir ainda mais", correct: false }
        ]
    },
    {
        question: "O que fazer se descobrir que compartilhou uma fake news?",
        answers: [
            { text: "Corrigir e informar amigos", correct: true },
            { text: "Deletar a conta", correct: false },
            { text: "Ignorar e continuar", correct: false },
            { text: "Denunciar o site confiável", correct: false }
        ]
    }
];

const questionContainer = document.getElementById('question-container');
const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const scoreElement = document.getElementById('score');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreElement.innerText = '';
    nextButton.style.display = 'none';
    questionContainer.style.display = 'block';
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;
    
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        if(answer.correct) button.dataset.correct = answer.correct;
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = 'none';
    while(answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === "true";
    if(correct) score++;

    Array.from(answerButtons.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === "true");
    });

    nextButton.style.display = 'block';
}

function setStatusClass(button, correct) {
    button.style.backgroundColor = correct ? 'green' : 'red';
    button.style.color = 'white';
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

function showScore() {
    questionContainer.style.display = 'none';
    scoreElement.innerText = `Você acertou ${score} de ${questions.length} perguntas!`;
}

startQuiz();
