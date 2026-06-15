const questions = [
    { question: "What is the capital of France?", answer: "paris" },
    { question: "What is 2 + 2?", answer: "4" },
    { question: "In which continent is Egypt located?", answer: "africa" }
];

let currentQuestionIndex = 0;
let score = 0;

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex < questions.length) {
        document.getElementById("question").innerText = questions[currentQuestionIndex].question;
        document.getElementById("feedback").innerText = "";
        document.getElementById("score").innerText = `Score: ${score}`;
    } else {
        endGame();
    }
}

function checkAnswer() {
    const userAnswer = document.getElementById("answer").value.toLowerCase();
    if (userAnswer === questions[currentQuestionIndex].answer) {
        score++;
        document.getElementById("feedback").innerText = "Correct!";
        document.getElementById("feedback").classList.add('correct');
    } else {
        document.getElementById("feedback").innerText = "Wrong! The correct answer is: " + questions[currentQuestionIndex].answer;
        document.getElementById("feedback").classList.add('wrong');
    }
    document.getElementById("answer").value = ""; // Clear input
    currentQuestionIndex++;
    setTimeout(showQuestion, 2000);
}

function endGame() {
    document.getElementById("question").innerText = "Game Over! Your final score is: " + score;
    document.getElementById("answer").style.display = "none";
    document.getElementById("submit").style.display = "none";
    document.getElementById("feedback").innerText = "";
}

document.getElementById("submit").addEventListener("click", checkAnswer);
startGame();
