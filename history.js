const history = JSON.parse(localStorage.getItem("quizHistory") || "[]");
const body = document.getElementById("historyBody");
const empty = document.getElementById("emptyHistory");
const summary = document.getElementById("historySummary");

if (history.length === 0) {
  empty.classList.remove("hidden");
  document.querySelector(".table-wrap").classList.add("hidden");
  summary.innerHTML = '<div class="summary-box"><strong>0</strong><span>Quiz attempts</span></div>';
} else {
  const average = Math.round(history.reduce((sum, item) => sum + item.percentage, 0) / history.length);
  summary.innerHTML = `<div class="summary-box"><strong>${history.length}</strong><span>Quiz attempts</span></div><div class="summary-box"><strong>${average}%</strong><span>Average score</span></div><div class="summary-box"><strong>${Math.max(...history.map(item => item.percentage))}%</strong><span>Best score</span></div>`;
  history.forEach(item => {
    const row = document.createElement("tr");
    [item.name, item.category, `${item.correct}/${item.total}`, `${item.percentage}%`, item.date].forEach((value, index) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      if (index === 3) cell.className = "score-pill";
      row.appendChild(cell);
    });
    body.appendChild(row);
  });
}
document.getElementById("clearHistory").addEventListener("click", () => {
  if (history.length && confirm("Clear all saved quiz history from this browser?")) {
    localStorage.removeItem("quizHistory");
    window.location.reload();
  }
});
