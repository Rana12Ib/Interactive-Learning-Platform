const steps =[];
const actionButtons = document.querySelectorAll(".actions button");
const runButton = document.querySelector(".run");
const result = document.querySelector(".result");
const resetButton = document.querySelector(".reset");
const reflection = document.querySelector(".reflection");

function drawRobot(position) {
    const cell = cells[position];
    if (cell.classList.contains("plant")) {
        cell.innerHTML = "🤖<span class='plant-icon'>🌱</span>";
    } else {
        cell.textContent = "🤖";
    }
}

let robotPosition = 0;
const cells = document.querySelectorAll(".robot-grid .cell");

// place robot at start
drawRobot(robotPosition);

actionButtons.forEach(button => {button.addEventListener("click", () => {
    steps.push(button.textContent);
    result.innerHTML = `<p class="muted">Steps chosen: ${steps.join(" ➡ ")}</p>`;
});});

runButton.addEventListener("click", () => {
    if (steps.length === 0) {
        result.innerHTML = `<p class="muted">The robot is waiting for instructions.</p>`;
        return;
    }

    // reset grid
    cells.forEach(cell => {
        if (cell.classList.contains("plant")) {
            cell.textContentL = "🌱";
        } else {
            cell.textContent = "";
        }
    });

    robotPosition = 0;
    drawRobot(robotPosition);
    steps.forEach(step => {
        if (step === "Walk forward" && robotPosition < cells.length - 1) {
            cells[robotPosition].textContent = "";
            robotPosition ++;
            drawRobot(robotPosition);
        }
        if (step === "Water plant" && robotPosition === cells.length - 1) {
            result.innerHTML = `<p>The robot watered the plant. Nice clear instructions.</p>`;
            reflection.hidden = false;
        }
    });

    // if Water plant not reached

    if (!steps.includes("Water plant") || robotPosition < cells.length - 1) {
        result.innerHTML = `<p class="muted">The robot followed your steps, but the plant is still dry.
        What could you add?
        </p>`;
        return;
    }
});

resetButton.addEventListener("click", () => {
    steps.length = 0;
    reflection.hidden = true;
    result.innerHTML = `<p class="muted">Steps cleared. Try again.</p>`;
});