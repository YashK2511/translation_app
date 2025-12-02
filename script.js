const translateBtn = document.getElementById("translateBtn");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const source = document.getElementById("source");
const target = document.getElementById("target");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");

translateBtn.addEventListener("click", async () => {
  const text = inputText.value.trim();
  if (!text) {
    outputText.textContent = "Please enter some text first.";
    return;
  }

  outputText.textContent = "Translating...";

  try {
    // ✅ Call your local proxy, which forwards to LibreTranslate
    const response = await fetch("http://localhost:3000/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        q: text,
        source: source.value,
        target: target.value,
        format: "text",
      }),
    });

    const data = await response.json();

    if (data.translatedText) {
      outputText.textContent = data.translatedText;
    } else if (data.error) {
      outputText.textContent = "Server error: " + data.error;
    } else {
      outputText.textContent = "Translation failed. Try again.";
    }
  } catch (err) {
    console.error(err);
    outputText.textContent = "Error connecting to translation server.";
  }
});

copyBtn.addEventListener("click", () => {
  const text = outputText.textContent;
  if (text) {
    navigator.clipboard.writeText(text);
    copyBtn.textContent = "✅ Copied!";
    setTimeout(() => (copyBtn.textContent = "📋 Copy"), 1500);
  }
});

speakBtn.addEventListener("click", () => {
  const text = outputText.textContent;
  if (text && "speechSynthesis" in window) {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = target.value;
    window.speechSynthesis.speak(utter);
  }
});