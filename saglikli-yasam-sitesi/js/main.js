document.addEventListener("DOMContentLoaded", () => {
  const checks = Array.from(document.querySelectorAll(".habit-check"));
  const summary = document.getElementById("progressSummary");

  if (!checks.length || !summary) return;

  const updateSummary = () => {
    const completed = checks.filter((item) => item.checked).length;
    summary.textContent = `Tamamlanan adım: ${completed} / ${checks.length}`;
  };

  checks.forEach((check) => {
    check.addEventListener("change", updateSummary);
  });

  updateSummary();
});