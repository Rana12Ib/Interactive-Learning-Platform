const params = new URLSearchParams(window.location.search);
const lessonId = params.get("lesson");
if (!lessonId || !lessons[lessonId]) {
  document.body.innerHTML = "<p>Lesson not found</p>";
  throw new Error("Invalid lesson id");
}
let lesson = lessons[lessonId];
const steps = [];
const runButton = document.querySelector(".run");
const result = document.querySelector(".result");
const resetButton = document.querySelector(".reset");
const reflection = document.querySelector(".reflection");
const actionsContainer = document.getElementById("actions");
const gridContainer = document.querySelector(".robot-grid");
const runStatus = document.getElementById("run-status");
const replay = document.getElementById("replay");
 

document.getElementById("lesson-title").textContent = lesson.title;
document.getElementById("lesson-instructions").textContent = lesson.instructions;




// create grid dynamically
gridContainer.innerHTML = "";
for (let i = 0; i < lesson.gridLength; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  if (i === lesson.plantPosition) {
    cell.classList.add("plant");
    cell.textContent = "🌱";
  }
  gridContainer.appendChild(cell);
}

const cells = document.querySelectorAll(".robot-grid .cell");

let robotPosition = 0;
let currentStepIndex = 0;
let runInterval = null;
let isRunning = false;

// draw robot at given position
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

const stepsChosenContainer = document.getElementById("steps-chosen");

function addStep(actionType, label) {
  steps.push(actionType);

  const stepBtn = document.createElement("button");
  stepBtn.textContent = label;
  stepBtn.classList.add("step-button");
  stepsChosenContainer.appendChild(stepBtn);

  // No highlight here
  result.innerHTML = `<p class="muted">Steps chosen: ${steps.map((s,i)=>i+1).join(" ➡ ")}</p>`;
}

// reset grid and robot position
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
  // remove button highlights
  actionsContainer.querySelectorAll("button").forEach(btn => btn.classList.remove("current-step"));
}

// highlight current step button
function highlightCurrentStep(index) {
  const buttons = actionsContainer.querySelectorAll("button");
  buttons.forEach(btn => btn.classList.remove("current-step"));

  if (index < buttons.length) {
    buttons[index].classList.add("current-step");
  }
}

// run one step of the robot
function runNextStep() {
  if (currentStepIndex >= steps.length) {
    clearInterval(runInterval);

    const success = lesson.goal(robotPosition, steps);
    let hint = "";


    if (!success && lesson.getHint) hint = lesson.getHint(robotPosition, steps);
    if (!success) {highlightMistakeSteps();}

    result.innerHTML = success
      ? `<p>${lesson.onSuccess()}</p>`
      : `<p class="muted">${lesson.onFailure()}</p>` +
        (hint ? `<p class="hint">${hint}</p>` : "");
        if (success && lessonId) {
          localStorage.setItem(`lesson-complete-${lessonId}`, "true");}

    reflection.hidden = !success;

    replay.textContent = buildReplay(steps, robotPosition);
    replay.hidden = false;

    // remove highlights at the very end
    stepsChosenContainer.querySelectorAll(".step-button").forEach(btn => btn.classList.remove("current-step"));
    runStatus.textContent = "Finished.";
    isRunning = false;
    setControlsDisabled(false);console.log("c-8 called, success=", success);
    
    return;
  }

  
const step = steps[currentStepIndex];

  // highlight **this step in sequence**
  const stepButtons = stepsChosenContainer.querySelectorAll(".step-button");
  stepButtons.forEach(btn => btn.classList.remove("current-step"));
  if (currentStepIndex < stepButtons.length) {
    stepButtons[currentStepIndex].classList.add("current-step");
  }

  // move robot for this step
  if (step === "move" && robotPosition < cells.length - 1) {
    robotPosition++;
    drawRobot(robotPosition);
  }

  currentStepIndex++;
  
}

// enable/disable controls
  function setControlsDisabled(disabled) {
    actionsContainer.querySelectorAll("button").forEach(btn => {
      btn.disabled = disabled;
    });

    // disable run button while running
    runButton.disabled = disabled;
    resetButton.disabled = false;
  }

  
function buildReplay(steps, finalPosition) {
  let text = "The robot did:\n";
  steps.forEach((step, i) => {
    if (step === "move") {
      text += `• Step ${i +1}: Moved forward\n`;
    }
    else {
      text += `• Step ${i +1}: ${step}\n`;
    }
  });
  text += `\nIt stopped at position ${finalPosition + 1}.`;
  return text;
}

function highlightMistakeSteps() {
  const stepButtons = stepsChosenContainer.querySelectorAll(".step-button");

  // default: clear
  stepButtons.forEach(btn => btn.classList.remove("mistake"));

  if (!lesson.expectedMoves) return;
  console.log("expectedMoves:", lesson.expectedMoves);

  const moveButtons = [...stepButtons].filter((_, i) => steps[i] === "move");

  if (moveButtons.length > lesson.expectedMoves) {
    // too many moves ➡ highlight extra ones
    moveButtons.slice(lesson.expectedMoves).forEach(btn => btn.classList.add("mistake"));
  } 
  
  if (moveButtons.length < lesson.expectedMoves) {
    // not enough moves ➡ highlight last step
    const last = moveButtons[moveButtons.length - 1];
    if (last) last.classList.add("mistake");
  }

  console.log("steps:", steps);
  console.log("stepButtons:", stepButtons.length);

    }

// generate action buttons
lesson.actions.forEach(action => {
  const button = document.createElement("button");
  button.textContent = action.label;
  button.addEventListener("click", () => {
    addStep(action.type, action.label);
  });
  actionsContainer.appendChild(button);
});

// initialize grid and robot
resetGrid();

// run button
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

// reset button
resetButton.addEventListener("click", () => {
    // clear logical steps
    clearInterval(runInterval);

    isRunning = false;
    setControlsDisabled(false);
    runStatus.textContent = "";

    replay.hidden = true;
    replay.textContent = "";

    stepsChosenContainer.querySelectorAll(".step-button").forEach(btn => btn.classList.remove("mistake"));

    steps.length = 0; 

    // hide reflection
    reflection.hidden = true;

    // reset result
    result.innerHTML = `<p class="muted">Steps cleared. Try again.</p>`;

    // clear the robot grid
    resetGrid();

    // **clear visual step buttons**
    stepsChosenContainer.innerHTML = "";
});
