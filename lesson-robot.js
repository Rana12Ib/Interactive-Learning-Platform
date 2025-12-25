const steps =[];
const actionButtons = document.querySelectorAll(".actions button");
const runButton = document.querySelector(".run");
const result = document.querySelector(".result");
const resetButton = document.querySelector(".reset");

actionButtons.forEach(button => {button.addEventListener("click", () => {
    steps.push(button.textContent);
    result.innerHTML = `<p class="muted">Steps chosen: ${steps.join(" ➡ ")}</p>`;
});});

runButton.addEventListener("click", () => {
    if (steps.length === 0) {
        result.innerHTML = `<p class="muted">The robot is waiting for instructions.</p>`;
        return;
    }

    if (!steps.includes("Water plant")) {
        result.innerHTML = `<p class="muted">The robot followed your steps, but the plant is still dry.
        What could you add?
        </p>`;
        return;
    }

    result.innerHTML = `<p>The robot followed your instructions and watered the plant.
    Nice clear thinking.
    </p>`;
});

resetButton.addEventListener("click", () => {
    steps.length = 0;
    result.innerHTML = `<p class="muted">Steps cleared. Try again.</p>`;
});