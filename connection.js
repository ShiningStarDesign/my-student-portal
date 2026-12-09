const goLoginBtn = document.getElementById("GoLogin");

if (goLoginBtn) {
    goLoginBtn.addEventListener("click", function (event) {
        event.preventDefault();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        if (email === "" || password === "") {
            showToast("Please enter both email and password.", "error");
            return;
        }
        let students = fetchstudents();
        const student = students.find(student => student.email.toLowerCase() === email.toLowerCase() && student.password === password);
        if (student) {
            localStorage.setItem("loggedInStudent", JSON.stringify(student));
            window.location.href = "dashboard.html";
        } else {
            showToast("Invalid email or password. Please try again.", "error");
        }
    });
}
