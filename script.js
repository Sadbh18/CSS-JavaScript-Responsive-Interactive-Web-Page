// Part 1: Welcome message
const studentName = "Sadbh";
document.getElementById("welcome-message").textContent = `Welcome, ${studentName}!`;

// Part 2: Study counter
let count = 0;

const sessionText = document.getElementById("session-count");
const addButton = document.getElementById("add-session");
const resetButton = document.getElementById("reset-session");

function updateSessionCount() {
  sessionText.textContent = `Study sessions today: ${count}`;
}

addButton.addEventListener("click", function () {
  count++;
  updateSessionCount();
});

resetButton.addEventListener("click", function () {
  count = 0;
  updateSessionCount();
});

// Part 3: Weekly Goal Checker
const goals = ["Read notes", "Finish lab", "Practice JavaScript"];

for (let i = 0; i < goals.length; i++) {
  console.log(goals[i]);
}

const showGoalsButton = document.getElementById("show-goals");
const goalsOutput = document.getElementById("goals-output");

let goalsVisible = false;

showGoalsButton.addEventListener("click", function () {

  if (goalsVisible) {
    // hide goals
    goalsOutput.innerHTML = "";
    showGoalsButton.textContent = "Show Goals";
    goalsVisible = false;
  } else {
    // show goals
    for (let i = 0; i < goals.length; i++) {
      const li = document.createElement("li");
      li.textContent = goals[i];
      goalsOutput.appendChild(li);
    }

    showGoalsButton.textContent = "Hide Goals";
    goalsVisible = true;
  }

});

// Part 4: Simple decision
const hoursStudied = 3;

if (hoursStudied >= 3) {
  console.log("Good progress");
} else {
  console.log("You should study more");
}