document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = document.getElementById("theme-btn");

  // Apply saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") document.body.classList.add("dark");

  // Toggle dark mode when button clicked
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
      );
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const lyrics = [
    "Immerse your head in music",
    "Rain down on me",
    "Everything in its right place",
    "I am a man who will fight for your honor",
    "Lights are bright and the world turns around"
  ];

  const lyricBtn = document.getElementById("lyric-btn");
  const lyricDisplay = document.getElementById("lyric");

  lyricBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * lyrics.length);
    lyricDisplay.textContent = lyrics[randomIndex];
  });
});
