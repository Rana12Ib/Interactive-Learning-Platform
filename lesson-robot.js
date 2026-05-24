const params = new URLSearchParams(window.location.search);
const lessonId = params.get("lesson");

if (!lessonId || !lessons[lessonId]) {
  document.body.innerHTML = "<main class='container'><p>Lesson not found.</p><a href='index.html'>← Go back</a></main>";
  throw new Error("Invalid lesson id");
}

const lesson = lessons[lessonId];
const steps = [];

const runButton = document.querySelector(".run");
const result = document.querySelector(".result");
const resetButton = document.querySelector(".reset");
const reflection = document.querySelector(".reflection");
const actionsContainer = document.getElementById("actions");
const gridContainer = document.querySelector(".robot-grid");
const runStatus = document.getElementById("run-status");
const replay = document.getElementById("replay");
const nextLessonBtn = document.getElementById("next-lesson-btn");
const stepsChosenContainer = document.getElementById("steps-chosen");

const lessonOrder = ["robotWaterPlant", "robotStopBeforePlant", "robotTooManySteps"];

document.getElementById("lesson-title").textContent = lesson.title;
document.getElementById("lesson-instructions").textContent = lesson.instructions;

// Build grid dynamically
gridContainer.innerHTML = "";
for (let i = 0; i < lesson.gridLength; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  cell.setAttribute("aria-label", `Cell ${i + 1}`);
  if (i === lesson.plantPosition) {
    cell.classList.add("plant");
    cell.textContent = "🌱";
    cell.setAttribute("aria-label", `Cell ${i + 1} – plant`);
  }
  gridContainer.appendChild(cell);
}

const cells = document.querySelectorAll(".robot-grid .cell");
let robotPosition = 0;
let currentStepIndex = 0;
let runInterval = null;
let isRunning = false;

function drawRobot(position) {
  cells.forEach(cell => {
    if (!cell.classList.contains("plant")) cell.textContent = "";
  });
  if (position < 0 || position >= cells.length) return;
  const cell = cells[position];
  if (cell.classList.contains("plant")) {
    cell.innerHTML = "🤖<span class='plant-icon'>🌱</span>";
  } else {
    cell.textContent = "🤖";
  }
}

function addStep(actionType, label) {
  steps.push(actionType);
  const stepBtn = document.createElement("button");
  stepBtn.textContent = label;
  stepBtn.classList.add("step-button");
  stepsChosenContainer.appendChild(stepBtn);
  result.innerHTML = `<p class="muted">Steps chosen: ${steps.length}</p>`;
}

function resetGrid() {
  cells.forEach(cell => {
    if (cell.classList.contains("plant")) {
      cell.textContent = "🌱";
    } else {
      cell.textContent = "";
    }
  });
  robotPosition = 0;
  currentStepIndex = 0;
  drawRobot(robotPosition);
  actionsContainer.querySelectorAll("button").forEach(btn => btn.classList.remove("current-step"));
}

function setControlsDisabled(disabled) {
  actionsContainer.querySelectorAll("button").forEach(btn => {
    btn.disabled = disabled;
  });
  runButton.disabled = disabled;
  resetButton.disabled = false;
}

function getNextLessonId(currentId) {
  const index = lessonOrder.indexOf(currentId);
  if (index === -1) return null;
  return lessonOrder[index + 1] || null;
}

function buildReplay(steps, finalPosition) {
  let text = "The robot did:\n";
  steps.forEach((step, i) => {
    text += step === "move"
      ? `• Step ${i + 1}: Moved forward\n`
      : `• Step ${i + 1}: ${step}\n`;
  });
  text += `\nIt stopped at position ${finalPosition + 1}.`;
  return text;
}

function highlightMistakeSteps() {
  const stepButtons = stepsChosenContainer.querySelectorAll(".step-button");
  stepButtons.forEach(btn => btn.classList.remove("mistake"));
  if (!lesson.expectedMoves) return;

  const moveButtons = [...stepButtons].filter((_, i) => steps[i] === "move");

  if (moveButtons.length > lesson.expectedMoves) {
    moveButtons.slice(lesson.expectedMoves).forEach(btn => btn.classList.add("mistake"));
  } else if (moveButtons.length < lesson.expectedMoves) {
    const last = moveButtons[moveButtons.length - 1];
    if (last) last.classList.add("mistake");
  }
}

function runNextStep() {
  if (currentStepIndex >= steps.length) {
    clearInterval(runInterval);
    const success = lesson.goal(robotPosition, steps);
    let hint = "";
    if (!success && lesson.getHint) hint = lesson.getHint(robotPosition, steps);
    if (!success) highlightMistakeSteps();

    result.innerHTML = success
      ? `<p>${lesson.onSuccess()}</p>`
      : `<p class="muted">${lesson.onFailure()}</p>` + (hint ? `<p class="hint">${hint}</p>` : "");

    if (success && lessonId) {
      localStorage.setItem(`lesson-complete-${lessonId}`, "true");

      const nextLessonId = getNextLessonId(lessonId);
      if (nextLessonId) {
        nextLessonBtn.disabled = false;
        nextLessonBtn.onclick = () => {
          window.location.href = `lesson-robot.html?lesson=${nextLessonId}`;
        };
      } else {
        nextLessonBtn.textContent = "🎉 All lessons completed!";
        nextLessonBtn.disabled = true;
      }
    }

    reflection.hidden = !success;
    replay.textContent = buildReplay(steps, robotPosition);
    replay.hidden = false;
    stepsChosenContainer.querySelectorAll(".step-button").forEach(btn => btn.classList.remove("current-step"));
    runStatus.textContent = "Finished.";
    isRunning = false;
    setControlsDisabled(false);
    return;
  }

  const step = steps[currentStepIndex];

  // Highlight current step in the chosen sequence
  const stepButtons = stepsChosenContainer.querySelectorAll(".step-button");
  stepButtons.forEach(btn => btn.classList.remove("current-step"));
  if (currentStepIndex < stepButtons.length) {
    stepButtons[currentStepIndex].classList.add("current-step");
  }

  if (step === "move" && robotPosition < cells.length - 1) {
    robotPosition++;
    drawRobot(robotPosition);
  }

  currentStepIndex++;
}

// Generate action buttons
lesson.actions.forEach(action => {
  const button = document.createElement("button");
  button.textContent = action.label;
  button.addEventListener("click", () => addStep(action.type, action.label));
  actionsContainer.appendChild(button);
});

// Init
resetGrid();

runButton.addEventListener("click", () => {
  if (steps.length === 0) {
    result.innerHTML = `<p class="muted">The robot is waiting for instructions.</p>`;
    return;
  }
  isRunning = true;
  setControlsDisabled(true);
  reflection.hidden = true;
  runStatus.textContent = "Running...";
  clearInterval(runInterval);
  resetGrid();
  currentStepIndex = 0;
  runInterval = setInterval(runNextStep, 600);
});

resetButton.addEventListener("click", () => {
  clearInterval(runInterval);
  isRunning = false;
  setControlsDisabled(false);
  runStatus.textContent = "";
  replay.hidden = true;
  replay.textContent = "";
  steps.length = 0;
  reflection.hidden = true;
  result.innerHTML = `<p class="muted">Steps cleared. Try again.</p>`;
  resetGrid();
  stepsChosenContainer.innerHTML = "";
});
