document.getElementById("year").textContent = new Date().getFullYear();
const themeToggle = document.getElementById("themeToggle");
const saved = localStorage.getItem("theme");
if (saved === "light")
  document.documentElement.setAttribute("data-theme", "light");
themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  if (current === "light") {
    document.documentElement.removeAttribute("data-theme");
    localStorage.removeItem("theme");
    themeToggle.textContent = "🌙";
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "☀️";
  }
});
themeToggle.textContent =
  document.documentElement.getAttribute("data-theme") === "light" ? "☀️" : "🌙";
