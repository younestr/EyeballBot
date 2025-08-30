(async function eyeballBot() {
  const delay = (ms) => new Promise((res) => setTimeout(res, ms));
  const canvas = document.querySelector("canvas");
  const rect = canvas.getBoundingClientRect();

  function clickAt(x, y) {
    canvas.dispatchEvent(
      new MouseEvent("mousedown", {
        clientX: rect.left + x,
        clientY: rect.top + y,
        bubbles: true,
        cancelable: true,
        view: window,
      })
    );
  }

  async function fillNameAndRestart() {
    const nameInput = document.querySelector("input[name='yourname']");
    const okButton = document.querySelector("button[onclick*='NameEntered']");

    if (nameInput && okButton) {
      nameInput.value = "zghoda";
      nameInput.dispatchEvent(new Event("input", { bubbles: true }));
      console.log("✅ Entered name: zghoda");

      await delay(100);
      okButton.click();
      console.log("🟢 Clicked 'OK' button");

      await delay(500);
    } else {
      console.log("ℹ️ Score not in top 10 — no submission form");
    }

    // Always click "Play Again" regardless
    clickAt(200, 470);
    console.log("🔁 Clicked 'Play Again'");

    await delay(300);
    eyeballBot();
  }

  for (let i = 0; i < 21; i++) {
    const point = (p) => ({ x: p.R, y: p.y });
    const typeIndex = window.U;
    const s = point(window.s);
    console.log(`🔎 Puzzle ${i + 1}: Type = ${typeIndex}, Clicking at (${s.x}, ${s.y})`);

    clickAt(s.x, s.y);
    await delay(40);

    window.g = true;
    if (typeof window.KO === "function") window.KO();

    await delay(80);

    if (i < 20 && typeof window.V === "function" && window.e0 !== "") {
      window.V();
      await delay(50);
    }
  }

  console.log("🎉 Bot finished all 21 puzzles — waiting for final UI...");

  setTimeout(() => {
    clickAt(100, 100);
    console.log("👆 Triggered canvas click to activate scoring UI");
  }, 150);

  setTimeout(fillNameAndRestart, 600);
})();
