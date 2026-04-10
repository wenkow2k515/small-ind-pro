const buildCardBtn = document.getElementById("buildCardBtn");
const htmlOutput = document.getElementById("htmlOutput");

if (buildCardBtn && htmlOutput) {
  buildCardBtn.addEventListener("click", () => {
    const title = document.getElementById("demoTitle").value.trim() || "Untitled Card";
    const body = document.getElementById("demoBody").value.trim() || "Add a short reflection here.";
    htmlOutput.innerHTML = `
      <article>
        <header><h4>${title}</h4></header>
        <p>${body}</p>
      </article>
    `;
  });
}

const radiusRange = document.getElementById("radiusRange");
const hueRange = document.getElementById("hueRange");
const cssPreview = document.getElementById("cssPreview");

const updatePreview = () => {
  if (!radiusRange || !hueRange || !cssPreview) {
    return;
  }

  cssPreview.style.borderRadius = `${radiusRange.value}px`;
  cssPreview.style.backgroundColor = `hsl(${hueRange.value} 65% 42%)`;
};

radiusRange?.addEventListener("input", updatePreview);
hueRange?.addEventListener("input", updatePreview);
updatePreview();

const clickCount = document.getElementById("clickCount");
const incrementBtn = document.getElementById("incrementBtn");
const resetBtn = document.getElementById("resetBtn");

let count = 0;

incrementBtn?.addEventListener("click", () => {
  count += 1;
  clickCount.textContent = String(count);
});

resetBtn?.addEventListener("click", () => {
  count = 0;
  clickCount.textContent = "0";
});
