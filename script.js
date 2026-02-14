let timerInterval;
let timeLeft = 0;

// ===== TIMER FUNCTION =====
function startTimer() {
  const minutesInput = document.getElementById("minutes");
  const display = document.getElementById("timer");

  let minutes = parseInt(minutesInput.value);

  if (isNaN(minutes) || minutes <= 0) {
    alert("Please enter a valid number of minutes");
    return;
  }

  clearInterval(timerInterval);
  timeLeft = minutes * 60;

  updateTimerDisplay(display, timeLeft);

  timerInterval = setInterval(() => {
    timeLeft--;

    updateTimerDisplay(display, timeLeft);

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      alert("Time's up! Take a short break 😊");
    }
  }, 1000);
}

// ===== RESET TIMER =====
function resetTimer() {
  clearInterval(timerInterval);
  document.getElementById("timer").innerText = "00:00";
  document.getElementById("minutes").value = "";
}

// ===== UPDATE DISPLAY =====
function updateTimerDisplay(display, time) {
  let mins = Math.floor(time / 60);
  let secs = time % 60;

  display.innerText = 
    `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// ===== TASK MANAGER =====

function addTask() {
  const input = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");

  const task = input.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  li.innerText = task;

  // Click to delete
  li.onclick = () => {
    li.remove();
  };

  taskList.appendChild(li);
  input.value = "";
}
let isVisible = false;

function showMotivation() {
  const quotesBox = document.getElementById("motivationQuotes");

  if (!isVisible) {
    const quotes = [
      "Success is the sum of small efforts repeated day after day.",
      "Study now, be proud later.",
      "Push yourself, because no one else is going to do it for you."
    ];

    let html = "";
    quotes.forEach(q => {
      html += `<p>✨ ${q}</p>`;
    });

    quotesBox.innerHTML = html;
    quotesBox.style.display = "block";
    isVisible = true;
  } else {
    quotesBox.style.display = "none";
    isVisible = false;
  }
}

