const lessons = {
  robotWaterPlant: {
    id: "robot-water-plant",
    title: "Tell the robot what to do",
    instructions: "Help the robot water the plant by giving clear steps.",
    
    actions: [
      { label: "Walk forward", type: "move" },
      { label: "Water plant", type: "water" }
    ],

    gridLength: 5,
    plantPosition: 4,
    

    goal(position, steps) {
      return position === this.plantPosition && steps.includes("water");
    },

    

    onSuccess() {
      return "The robot reached the plant and watered it. You gave clear steps.";
    },

    onFailure() {
      return "The robot followed your steps but the plant is still dry. What could you add?";
    },

    getHint(position, steps) {
      if (position < this.plantPosition) return "The robot didn't reach the plant. Try adding more moves.";
      if (position > this.plantPosition) return "The robot went too far. Remove unnecessary moves.";
      return "";
    }
  }
};

lessons.robotStopBeforePlant = {
  id: "robot-stop-before-plant",
  title: "Stop at the right place",
  instructions: "Help the robot stop before it reaches the plant.",

  actions: [
    { label: "Walk forward", type: "move" }
  ],

  gridLength: 5,
  plantPosition: 4, // target cell is cell 4
  expectedMoves: 3,
  // goal: success only if robot stops exactly at cell 3
  goal(position, steps) {
    return position === this.plantPosition - 1;
  },

  onSuccess() {
    return "The robot stopped at the right spot. Great control.";
  },

  onFailure() {
    return "The robot didn’t stop in the right place. What step could you change?";
  },

  // contextual hints for overshoot/undershoot
  getHint(position, steps) {
   const moves = steps.filter(s => s === "move").length;

  if (moves < this.expectedMoves) {
    return "The robot didn’t go far enough. What step could you add?";
  }

  if (moves > this.expectedMoves) {
    return "The robot went too far. What step could you remove?";
  }

  return "Look closely at the order of your steps.";
}
};


lessons.robotTooManySteps = {
  id: "robot-too-many-steps",
  title: "Too many steps",
  instructions: "Help the robot stop before it goes too far.",

  actions: [
    { label: "Walk forward", type: "move" }
  ],

  gridLength: 5,
  plantPosition: 4, // target cell is cell 4

  goal(position) {
    return position === 3;
  },

  onSuccess() {
    return "Nice! The robot stopped at exactly the right spot.";
  },

  onFailure() {
    return "The robot didn’t stop correctly.";
  },

  getHint(position) {
    if (position > 3) {
      return "The robot walked too far. Try fewer steps.";
    }
    if (position < 3) {
      return "The robot didn’t walk far enough.";
    }
    return "";
  }
};