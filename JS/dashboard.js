const SESSION_TIMEOUT_MS = 10 * 60 * 60 * 1000;
const AWAY_TIME_KEY = "lastAwayAt";

function recordAwayTime() {
  localStorage.setItem(AWAY_TIME_KEY, String(Date.now()));
}

function checkSessionExpiration() {
  const awayTimestamp = localStorage.getItem(AWAY_TIME_KEY);
  if (!awayTimestamp) return;

  const elapsedMs = Date.now() - Number(awayTimestamp);

  if (elapsedMs >= SESSION_TIMEOUT_MS) {
    localStorage.removeItem("loggedInStudent");
    localStorage.removeItem(AWAY_TIME_KEY);
    alert("Your connection time has expired (10 hours away). Please log in again.");
    window.location.href = "index.html";
  } else {
    localStorage.removeItem(AWAY_TIME_KEY);
  }
}

const loggedStudentData = localStorage.getItem("loggedInStudent");

if (!loggedStudentData) {
  window.location.href = "index.html";
} else {
  const student = JSON.parse(loggedStudentData);

  document.getElementById("welcomeMessage").textContent =
    `Connection successful! Welcome ${student.name}.`;
  document.getElementById("studentSectorBadge").textContent = student.sector;
  document.getElementById("studentName").textContent = student.name;
  document.getElementById("studentNickname").textContent = student.nickname;
  document.getElementById("studentEmail").textContent = student.email;
  document.getElementById("studentAge").textContent = `${student.age} years old`;
  document.getElementById("studentSector").textContent = student.sector;
}

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("loggedInStudent");
    window.location.href = "index.html";
  });
}

checkSessionExpiration();

document.addEventListener("visibilitychange", function () {
  if (document.hidden) {
    recordAwayTime();
  } else {
    checkSessionExpiration();
  }
});

window.addEventListener("pagehide", recordAwayTime);
