const buttons = document.querySelectorAll("button");
const message = document.getElementById("message");

function handleAgeSelection(ageRange) {
    message.textContent = "";
    setTimeout(() => {
        message.textContent = "Nice choice. We'll start by building something simple together.";
    }, 300);
}
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    handleAgeSelection(button.textContent);
  });
});