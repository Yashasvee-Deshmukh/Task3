// -------------------- QUIZ FUNCTIONALITY --------------------
const quizData = [
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: "CSS"
  },
  {
    question: "Which language is used to add interactivity?",
    options: ["C++", "Java", "JavaScript", "SQL"],
    answer: "JavaScript"
  },
  {
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Applied Program Info", "App Process Interaction", "None"],
    answer: "Application Programming Interface"
  }
];

let currentQuestion = 0;
let score = 0;

const quizContainer = document.getElementById("quiz-container");
const nextBtn = document.getElementById("nextBtn");
const quizResult = document.getElementById("quizResult");

function loadQuestion() {
  quizContainer.innerHTML = "";
  const q = quizData[currentQuestion];
  const questionEl = document.createElement("h3");
  questionEl.textContent = q.question;

  quizContainer.appendChild(questionEl);

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => {
      if (option === q.answer) {
        score++;
      }
      nextBtn.style.display = "block";
    };
    quizContainer.appendChild(btn);
  });
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
    nextBtn.style.display = "none";
  } else {
    quizContainer.innerHTML = "";
    quizResult.textContent = `✅ Quiz Completed! Your score: ${score}/${quizData.length}`;
    nextBtn.style.display = "none";
  }
});

loadQuestion();
nextBtn.style.display = "none";

// -------------------- API FETCH --------------------
document.getElementById("getJoke").addEventListener("click", async () => {
  const res = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await res.json();
  document.getElementById("joke").textContent = `😂 ${data.setup} — ${data.punchline}`;
});
