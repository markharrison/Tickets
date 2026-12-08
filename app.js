const themeToggle = document.querySelector("#theme-toggle");
const bookingButton = document.querySelector("#book-ticket");
const bookingDialog = document.querySelector("#booking-dialog");
const root = document.documentElement;

function updateThemeToggle() {
  const isDark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
}

updateThemeToggle();

themeToggle.addEventListener("click", () => {
  const isDark = root.dataset.theme !== "dark";

  root.dataset.theme = isDark ? "dark" : "light";
  updateThemeToggle();
  document.cookie = `theme=${root.dataset.theme}; Max-Age=31536000; Path=/; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
  if (!document.cookie.split("; ").includes(`theme=${root.dataset.theme}`)) {
    console.warn("Theme preference could not be saved. Enable cookies and serve the site over HTTP(S).");
  }
});

bookingButton.addEventListener("click", () => {
  bookingDialog.showModal();
});

bookingDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    bookingDialog.close();
  }
});

bookingDialog.addEventListener("close", () => {
  bookingButton.focus();
});
