function setMood(mood) {
  localStorage.setItem("w360_mood", mood);
  document.getElementById("moodResult").innerText =
    "You selected: " + mood;
}

function addGoal() {
  let goal = document.getElementById("goalInput").value;
  let li = document.createElement("li");
  li.innerText = goal;
  document.getElementById("goalList").appendChild(li);
}

function startBreathing() {
  let status = document.getElementById("breathingStatus");
  status.innerText = "Inhale 4s...";
  setTimeout(() => status.innerText = "Hold 7s...", 4000);
  setTimeout(() => status.innerText = "Exhale 8s...", 11000);
  setTimeout(() => status.innerText = "Completed 💜", 19000);
}

function saveJournal() {
  let entry = document.getElementById("journalEntry").value;
  let entries = JSON.parse(localStorage.getItem("w360_journal")) || [];
  entries.push(entry);
  localStorage.setItem("w360_journal", JSON.stringify(entries));

  let output = "";
  entries.forEach(e => output += `<p>${e}</p>`);
  document.getElementById("journalList").innerHTML = output;
}