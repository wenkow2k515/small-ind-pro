const loadHighlightsBtn = document.getElementById("loadHighlights");
const highlightsOutput = document.getElementById("highlightsOutput");

const renderHighlights = (highlights) => {
  const html = highlights
    .map(
      (item) => `
        <article>
          <h3>${item.title}</h3>
          <p><strong>Role:</strong> ${item.role}</p>
          <p>${item.summary}</p>
        </article>
      `
    )
    .join("");

  highlightsOutput.innerHTML = html;
};

loadHighlightsBtn?.addEventListener("click", async () => {
  highlightsOutput.innerHTML = "<p>Loading highlights...</p>";

  try {
    const response = await fetch("data/cv-highlights.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("Could not load local highlights file");
    }

    const highlights = await response.json();
    renderHighlights(highlights);
  } catch (error) {
    highlightsOutput.innerHTML = `<p class="notice error">AJAX load failed: ${error.message}</p>`;
  }
});
