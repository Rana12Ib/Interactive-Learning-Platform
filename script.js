const buttons = document.querySelectorAll("button");
const message = document.getElementById("message");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    message.textContent = `Great. Let's build something for ages ${button.textContent}.`;
  });
});