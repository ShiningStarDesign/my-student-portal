const localStorageKey = "students";
function fetchstudents() {
    return JSON.parse(localStorage.getItem(localStorageKey)) || [];
}

function savestudents(students) {
    localStorage.setItem(localStorageKey, JSON.stringify(students));
}

function researchStudentByEmail(email) {
    const students = fetchstudents();
    return students.find(student => student.email.toLowerCase() === email.toLowerCase()) || null;
}

function showToast(message, type = "error") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.classList.add("toast", `toast--${type}`);
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
}
