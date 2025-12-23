const buttons = document.querySelectorAll("button");
const message = document.getElementById("message");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    message.textContent = "";
    setTimeout(() => {
      message.textContent = "Nice choice. We'll start by building something simple together.";
    }, 300);
  });
});