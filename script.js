// Quiz questions organized by category
const quizData = {
  Countries: [
    { question: "Capital of France?", options: ["Paris","Rome","Berlin","Madrid"], answer: "Paris" },
    { question: "Which country has the Great Wall?", options: ["India","China","Japan","Korea"], answer: "China" }
  ],
  Animals: [
    { question: "Largest mammal?", options: ["Elephant","Blue Whale","Giraffe","Hippo"], answer: "Blue Whale" },
    { question: "Fastest land animal?", options: ["Cheetah","Lion","Horse","Tiger"], answer: "Cheetah" }
  ],
  Literature: [
    { question: "Author of 'Hamlet'?", options: ["Shakespeare","Tolstoy","Dickens","Homer"], answer: "Shakespeare" },
    { question: "Epic poem 'Odyssey' was written by?", options: ["Virgil","Homer","Milton","Sophocles"], answer: "Homer" }
  ],
  Planets: [
    { question: "Which planet is closest to the Sun?", options: ["Venus","Mercury","Mars","Earth"], answer: "Mercury" },
    { question: "Which planet has rings?", options: ["Mars","Saturn","Venus","Jupiter"], answer: "Saturn" }
  ],
  History: [
    { question: "Who was the first US President?", options: ["Lincoln","Washington","Jefferson","Adams"], answer: "Washington" },
    { question: "World War II ended in?", options: ["1945","1939","1918","1950"], answer: "1945" }
  ],
  Sports: [
    { question: "How many players in a football team?", options: ["9","11","7","10"], answer: "11" },
    { question: "Olympics are held every ___ years?", options: ["2","3","4","5"], answer: "4" }
  ]
};

let currentCategory = null;
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 30;
let username = "";

// Elements
const startBtn = document.getElementById("start-btn");
const nameSection = document.getElementById("name-section");
const categorySection = document.getElementById("category-section");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const finalScoreEl = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");
const leaderboardSection = document.getElementById("leaderboard-section");
const leaderboardList = document.getElementById("leaderboard-list");
const clearBtn = document.getElementById("clear-btn");

// Start quiz after entering name
startBtn.addEventListener("click", () => {
  username = document.getElementById("username").value.trim();
  if (username) {
    nameSection.classList.add("hidden");
    categorySection.classList.remove("hidden");
    leaderboardSection.classList.add("hidden"); // hide leaderboard during category selection
  } else {
    alert("Please enter your name to start!");
  }
});

// Category selection
document.querySelectorAll(".category-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentCategory = btn.dataset.category;
    categorySection.classList.add("hidden");
    quizSection.classList.remove("hidden");
    leaderboardSection.classList.add("hidden"); // hide leaderboard during quiz
    startQuiz();
  });
});

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  timeLeft = 30;
  scoreEl.textContent = `Score: ${score}`;
  nextBtn.disabled = true;
  showQuestion();
  startTimer();
}

function showQuestion() {
  const currentQuestion = quizData[currentCategory][currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;
  optionsEl.innerHTML = "";
  currentQuestion.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option-btn");
    btn.onclick = () => checkAnswer(option);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const currentQuestion = quizData[currentCategory][currentQuestionIndex];
  if (selected === currentQuestion.answer) {
    score++;
    scoreEl.textContent = `Score: ${score}`;
  }
  nextBtn.disabled = false;
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData[currentCategory].length) {
    showQuestion();
    nextBtn.disabled = true;
  } else {
    endQuiz();
  }
}

function startTimer() {
  timerEl.textContent = `Time: ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      endQuiz();
    }
  }, 1000);
}

function endQuiz() {
  clearInterval(timer);
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  finalScoreEl.textContent = score;

  // Save to leaderboard
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.push({ name: username, score, category: currentCategory });
  leaderboard.sort((a, b) => b.score - a.score);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

  // Show leaderboard again on result page
  leaderboardSection.classList.remove("hidden");
  displayLeaderboard();
}

function displayLeaderboard() {
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboardList.innerHTML = "";
  if (leaderboard.length === 0) {
    leaderboardList.innerHTML = "<li>No scores yet</li>";
  } else {
    leaderboard.forEach(entry => {
      const li = document.createElement("li");
      li.textContent = `${entry.name} (${entry.category}) - ${entry.score}`;
      leaderboardList.appendChild(li);
    });
  }
}

function clearLeaderboard() {
  localStorage.removeItem("leaderboard");
  displayLeaderboard();
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", () => {
  resultSection.classList.add("hidden");
  categorySection.classList.remove("hidden");
  leaderboardSection.classList.add("hidden"); // hide leaderboard when restarting
});
clearBtn.addEventListener("click", clearLeaderboard);

// Show leaderboard at start
displayLeaderboard();