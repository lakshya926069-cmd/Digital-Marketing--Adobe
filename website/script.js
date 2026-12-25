const copyButton = document.querySelector("#copyTag");
const feedback = document.querySelector("#feedback");
copyButton?.addEventListener("click", async () => {
  const tag = "#SparkYourMoment";
  try {
    await navigator.clipboard.writeText(tag);
    feedback.textContent = "Hashtag copied. Share your moment!";
  } catch {
    feedback.textContent = "Use this campaign hashtag: " + tag;
  }
});