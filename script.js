const quizData = [
{
    question: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "Home Tool Markup Language",
        "Hyperlinks Text Language",
        "Hyper Tool Multi Language"
    ],
    answer: "Hyper Text Markup Language"
},
{
    question: "Which language is used for styling web pages?",
    options: [
        "HTML",
        "CSS",
        "Java",
        "Python"
    ],
    answer: "CSS"
},
{
    question: "Which language is used for web page interactivity?",
    options: [
        "HTML",
        "CSS",
        "JavaScript",
        "SQL"
    ],
    answer: "JavaScript"
}
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const counterElement = document.getElementById("counter");

function loadQuestion() {

    const currentQuiz = quizData[currentQuestion];

    counterElement.innerText =
        `Question ${currentQuestion + 1} of ${quizData.length}`;

    questionElement.innerText = currentQuiz.question;

    optionsElement.innerHTML = "";

    currentQuiz.options.forEach(option => {

        const label = document.createElement("label");

        label.classList.add("option");

        label.innerHTML = `
            <input type="radio" name="answer" value="${option}">
            ${option}
        `;

        optionsElement.appendChild(label);
    });

    if (currentQuestion === quizData.length - 1) {
        nextBtn.innerText = "Submit Quiz";
    } else {
        nextBtn.innerText = "Next";
    }
}

nextBtn.addEventListener("click", () => {

    const selectedAnswer =
        document.querySelector('input[name="answer"]:checked');

    if (!selectedAnswer) {
        alert("Please select an answer!");
        return;
    }

    if (selectedAnswer.value === quizData[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {

    let message = "";

    if (score === quizData.length) {
        message = "🏆 Excellent!";
    }
    else if (score >= quizData.length / 2) {
        message = "🎉 Good Job!";
    }
    else {
        message = "📚 Keep Practicing!";
    }

    document.getElementById("quiz").innerHTML = `
        <div style="text-align:center;">
            <h2>${message}</h2>
            <br>
            <h3>Your Score</h3>
            <h1>${score}/${quizData.length}</h1>
            <br>
            <button onclick="location.reload()">
                Restart Quiz
            </button>
        </div>
    `;
}

loadQuestion();