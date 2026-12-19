const questions = [
    {
        question: "1. What is phishing?",
        options: [
            "A computer game",
            "A cyber attack to steal sensitive information",
            "A programming language",
            "A computer network"
        ],
        answer: 1
    },
    {
        question: "2. Which is a phishing warning sign?",
        options: [
            "Unexpected urgent email",
            "Verified sender",
            "Normal communication",
            "Official application"
        ],
        answer: 0
    },
    {
        question: "3. What should you do with an unknown link?",
        options: [
            "Click it immediately",
            "Share it",
            "Verify it before opening",
            "Enter your password"
        ],
        answer: 2
    },
    {
        question: "4. What does OTP stand for?",
        options: [
            "Online Transfer Process",
            "One Time Password",
            "Open Technology Program",
            "Online Tracking Protocol"
        ],
        answer: 1
    },
    {
        question: "5. How can you protect your account?",
        options: [
            "Share your password",
            "Use the same password everywhere",
            "Ignore updates",
            "Use strong passwords and 2FA"
        ],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const result = document.getElementById("result");
const restartBtn = document.getElementById("restartBtn");

function showQuestion() {
    answered = false;
    feedback.textContent = "";
    nextBtn.disabled = true;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    optionsElement.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option-btn";

        button.addEventListener("click", function() {
            checkAnswer(index, button);
        });

        optionsElement.appendChild(button);
    });
}

function checkAnswer(selected, selectedButton) {
    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].answer;
    const buttons = optionsElement.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correct) {
            button.classList.add("correct");
        }
    });

    if (selected === correct) {
        score++;
        feedback.textContent = "Correct Answer! Well done.";
        feedback.style.color = "#5de5a0";
    } else {
        selectedButton.classList.add("wrong");
        feedback.textContent =
            "Incorrect! The correct answer is: " +
            questions[currentQuestion].options[correct];

        feedback.style.color = "#ff7777";
    }

    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", function() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.hidden = true;
    optionsElement.hidden = true;
    feedback.hidden = true;
    nextBtn.hidden = true;

    result.hidden = false;
    restartBtn.hidden = false;

    result.textContent =
        "Your Score: " + score + " / " + questions.length;
}

restartBtn.addEventListener("click", function() {
    currentQuestion = 0;
    score = 0;

    questionElement.hidden = false;
    optionsElement.hidden = false;
    feedback.hidden = false;
    nextBtn.hidden = false;

    result.hidden = true;
    restartBtn.hidden = true;

    showQuestion();
});

// Start Quiz
showQuestion();

console.log("PhishGuard Loaded Successfully!");