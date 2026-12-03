const themeToggle = document.querySelector("#theme-toggle");
const bookingButton = document.querySelector("#book-ticket");
const bookingDialog = document.querySelector("#booking-dialog");
const root = document.documentElement;

themeToggle.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));

themeToggle.addEventListener("click", () => {
  const isDark = root.dataset.theme !== "dark";

  root.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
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
