const questionBank = {
  "General Knowledge": [
    {q:"Which is the largest ocean on Earth?",a:["Atlantic Ocean","Indian Ocean","Pacific Ocean","Arctic Ocean"],correct:2},
    {q:"What is the capital of Japan?",a:["Seoul","Tokyo","Beijing","Bangkok"],correct:1},
    {q:"How many days are there in a leap year?",a:["364","365","366","367"],correct:2},
    {q:"Which planet is known as the Red Planet?",a:["Venus","Mars","Jupiter","Mercury"],correct:1},
    {q:"What is the currency of the United Kingdom?",a:["Euro","Dollar","Pound sterling","Yen"],correct:2},
    {q:"Which animal is the tallest in the world?",a:["Elephant","Giraffe","Camel","Horse"],correct:1},
    {q:"How many continents are commonly recognised?",a:["Five","Six","Seven","Eight"],correct:2},
    {q:"Which instrument is used to measure temperature?",a:["Barometer","Thermometer","Compass","Hygrometer"],correct:1},
    {q:"What is the national flower of India?",a:["Rose","Lotus","Sunflower","Jasmine"],correct:1},
    {q:"Which gas do plants absorb from the atmosphere?",a:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],correct:2}
  ],
  "Science": [
    {q:"What is the chemical symbol for water?",a:["CO2","H2O","O2","NaCl"],correct:1},
    {q:"Which organ pumps blood around the human body?",a:["Lungs","Brain","Heart","Liver"],correct:2},
    {q:"What is the closest star to Earth?",a:["Sirius","The Sun","Polaris","Vega"],correct:1},
    {q:"Which part of a plant absorbs water from soil?",a:["Leaves","Flower","Roots","Stem"],correct:2},
    {q:"What force pulls objects towards Earth?",a:["Friction","Magnetism","Gravity","Pressure"],correct:2},
    {q:"What is the boiling point of water at sea level?",a:["50°C","75°C","100°C","120°C"],correct:2},
    {q:"Which blood cells help fight infections?",a:["Red blood cells","White blood cells","Platelets","Plasma"],correct:1},
    {q:"Which gas do humans need for respiration?",a:["Oxygen","Helium","Carbon dioxide","Neon"],correct:0},
    {q:"What is the basic unit of life?",a:["Atom","Tissue","Cell","Organ"],correct:2},
    {q:"Which vitamin is produced when skin is exposed to sunlight?",a:["Vitamin A","Vitamin B12","Vitamin C","Vitamin D"],correct:3}
  ],
  "Technology": [
    {q:"What does CPU stand for?",a:["Central Processing Unit","Computer Personal Unit","Central Program Utility","Control Processing User"],correct:0},
    {q:"Which of these is an operating system?",a:["Google","Linux","HTML","Wi-Fi"],correct:1},
    {q:"What does URL stand for?",a:["Uniform Resource Locator","Universal Record Link","User Reference Line","Unified Routing Language"],correct:0},
    {q:"Which device is commonly used to connect a computer to a network wirelessly?",a:["Scanner","Router","Plotter","Speaker"],correct:1},
    {q:"Which memory is volatile?",a:["ROM","SSD","RAM","DVD"],correct:2},
    {q:"What does USB stand for?",a:["Universal Serial Bus","United System Board","User Storage Base","Universal Software Backup"],correct:0},
    {q:"Which number system uses only 0 and 1?",a:["Decimal","Octal","Binary","Hexadecimal"],correct:2},
    {q:"Which of these is a web browser?",a:["Windows","Firefox","Python","Excel"],correct:1},
    {q:"What is the main purpose of a firewall?",a:["Edit photos","Protect a network","Print documents","Play audio"],correct:1},
    {q:"Which one is an example of cloud storage?",a:["Google Drive","Notepad","Calculator","Paint"],correct:0}
  ],
  "Web Development": [
    {q:"What does HTML stand for?",a:["HyperText Markup Language","HighText Machine Language","HyperTool Multi Language","Home Tool Markup Language"],correct:0},
    {q:"Which HTML tag is used to create a hyperlink?",a:["<link>","<a>","<href>","<url>"],correct:1},
    {q:"Which CSS property changes text colour?",a:["font-style","text-size","color","background"],correct:2},
    {q:"Which language adds interactivity to web pages?",a:["HTML","CSS","JavaScript","SQL"],correct:2},
    {q:"Which symbol is used for an ID selector in CSS?",a:[".","#","*","@"],correct:1},
    {q:"Which method selects an element by its ID in JavaScript?",a:["queryAll()","getElementById()","getClass()","selectId()"],correct:1},
    {q:"Which HTML element is used for the largest heading?",a:["<heading>","<h6>","<h1>","<head>"],correct:2},
    {q:"Which CSS layout system is designed for one-dimensional layouts?",a:["Flexbox","SQL","Canvas","SVG"],correct:0},
    {q:"Which keyword declares a block-scoped variable that can be reassigned?",a:["const","let","static","define"],correct:1},
    {q:"What does DOM stand for?",a:["Document Object Model","Data Output Method","Digital Ordinance Model","Document Oriented Mode"],correct:0}
  ]
};

const student = localStorage.getItem("quizStudent");
const category = localStorage.getItem("quizCategory");
if (!student || !questionBank[category]) {
  window.location.replace("../index.html");
}
const questions = questionBank[category];
let currentIndex = 0;
let answers = Array(questions.length).fill(null);
let remainingSeconds = 15 * 60;
let timerId;

const questionText = document.getElementById("questionText");
const answersBox = document.getElementById("answers");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const quizMessage = document.getElementById("quizMessage");

document.getElementById("quizCategory").textContent = category.toUpperCase();
document.getElementById("welcomeText").textContent = `Good luck, ${student}! Select one answer for each question.`;

function renderQuestion() {
  const item = questions[currentIndex];
  questionText.textContent = item.q;
  document.getElementById("questionCounter").textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  const percent = Math.round(((currentIndex + 1) / questions.length) * 100);
  document.getElementById("progressPercent").textContent = `${percent}%`;
  document.getElementById("progressBar").style.width = `${percent}%`;
  answersBox.innerHTML = "";
  item.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `answer-option${answers[currentIndex] === index ? " selected" : ""}`;
    button.setAttribute("aria-pressed", String(answers[currentIndex] === index));
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement("span");
    label.textContent = answer;
    button.append(letter, label);
    button.addEventListener("click", () => {
      answers[currentIndex] = index;
      quizMessage.textContent = "";
      renderQuestion();
    });
    answersBox.appendChild(button);
  });
  previousBtn.disabled = currentIndex === 0;
  previousBtn.style.opacity = currentIndex === 0 ? ".45" : "1";
  nextBtn.classList.toggle("hidden", currentIndex === questions.length - 1);
  submitBtn.classList.toggle("hidden", currentIndex !== questions.length - 1);
}
function updateTimer() {
  const mins = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const secs = String(remainingSeconds % 60).padStart(2, "0");
  document.getElementById("timer").textContent = `${mins}:${secs}`;
  if (remainingSeconds <= 60) document.querySelector(".timer").style.color = "#d34b4b";
  if (remainingSeconds <= 0) {
    clearInterval(timerId);
    finishQuiz(true);
    return;
  }
  remainingSeconds--;
}
function finishQuiz(timeUp = false) {
  clearInterval(timerId);
  const correct = questions.reduce((total, question, index) => total + (answers[index] === question.correct ? 1 : 0), 0);
  const result = {
    name: student, category, correct, total: questions.length,
    percentage: Math.round((correct / questions.length) * 100),
    date: new Date().toLocaleString(), timeUp
  };
  localStorage.setItem("latestQuizResult", JSON.stringify(result));
  const history = JSON.parse(localStorage.getItem("quizHistory") || "[]");
  history.unshift(result);
  localStorage.setItem("quizHistory", JSON.stringify(history.slice(0, 50)));
  window.location.href = "result.html";
}
previousBtn.addEventListener("click", () => { if (currentIndex > 0) { currentIndex--; renderQuestion(); } });
nextBtn.addEventListener("click", () => { if (currentIndex < questions.length - 1) { currentIndex++; renderQuestion(); } });
submitBtn.addEventListener("click", () => {
  const unanswered = answers.filter(answer => answer === null).length;
  if (unanswered > 0) {
    quizMessage.textContent = `You have ${unanswered} unanswered question(s). Please answer them before submitting.`;
    return;
  }
  if (confirm("Are you sure you want to submit your quiz?")) finishQuiz(false);
});
renderQuestion();
updateTimer();
timerId = setInterval(updateTimer, 1000);
