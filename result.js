const resultText = localStorage.getItem("latestQuizResult");
if (!resultText) {
  document.getElementById("resultHeading").textContent = "No result found";
  document.getElementById("resultGreeting").textContent = "Please take a quiz first.";
  document.querySelector(".score-circle").classList.add("hidden");
} else {
  const result = JSON.parse(resultText);
  const wrong = result.total - result.correct;
  document.getElementById("resultHeading").textContent = result.percentage >= 80 ? "Excellent work!" : result.percentage >= 50 ? "Good effort!" : "Keep practising!";
  document.getElementById("resultGreeting").textContent = `Well done, ${result.name}. Here is your quiz summary.`;
  document.getElementById("scorePercent").textContent = `${result.percentage}%`;
  document.querySelector(".score-circle").style.setProperty("--score", `${result.percentage}%`);
  document.getElementById("correctCount").textContent = result.correct;
  document.getElementById("wrongCount").textContent = wrong;
  document.getElementById("totalCount").textContent = result.total;
  document.getElementById("resultCategory").textContent = `Category: ${result.category}`;
  document.getElementById("resultSymbol").textContent = result.percentage >= 80 ? "🏆" : result.percentage >= 50 ? "🎯" : "📚";
  if (result.timeUp) document.getElementById("resultMessage").textContent = "Time was up. Your answers were submitted automatically.";
}
