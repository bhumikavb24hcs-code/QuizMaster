const categoryGrid = document.getElementById("categoryGrid");
const startForm = document.getElementById("startForm");
let selectedCategory = "General Knowledge";

categoryGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".category-card");
  if (!card) return;
  selectedCategory = card.dataset.category;
  document.querySelectorAll(".category-card").forEach(item => {
    const active = item === card;
    item.classList.toggle("selected", active);
    item.setAttribute("aria-pressed", String(active));
  });
});

startForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const message = document.getElementById("formMessage");
  if (name.length < 2) {
    message.textContent = "Please enter a name with at least 2 characters.";
    return;
  }
  localStorage.setItem("quizStudent", name);
  localStorage.setItem("quizCategory", selectedCategory);
  window.location.href = "pages/quiz.html";
});
