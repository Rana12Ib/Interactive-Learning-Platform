const buttons = document.querySelectorAll("button");
const message = document.getElementById("message");

function handleAgeSelection(ageRange) {
const encodedAge = encodeURIComponent(ageRange);
window.location.href = `kid.html?age=${encodedAge}`;
}
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    handleAgeSelection(button.textContent);
  });
});