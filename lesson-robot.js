const steps =[];
const actionButtons = document.querySelectorAll(".actions button");
const runButton = document.querySelector(".run");
const result = document.querySelector(".result");

actionButtons.forEach(button => {button.addEventListener("click", () => {
    steps.push(button.textContent);
    result.innerHTML = `<p class="muted">Steps chosen: ${steps.join(" ➡ ")}</p>`;
});});

runButton.addEventListener("click", () => {
    if (steps.length === 0) {
        result.innerHTML = `<p class="muted">The robot has no instructions yet.</p>`;
        return;
    }

    if (!steps.includes("Water plant")) {
        result.innerHTML = `<p class="muted">The robot walked around, but the plant is still dry.</p>`;
        return;
    }

    result.innerHTML = `<p>The plant is watered. Nice clear instructions.</p>`;
    steps.length = 0; // Clear steps after running
});