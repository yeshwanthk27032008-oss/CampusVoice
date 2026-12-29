
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const message = document.getElementById("message");

// Switch to Login
function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    message.textContent = "";
}

// Switch to Registration
function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    message.textContent = "";
}

// Display messages
function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}

// Student Registration
registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const regNo = document.getElementById("registerNo").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const department = document.getElementById("department").value;
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name || !regNo || !email || !department || !password) {
        showMessage("Please fill all fields!", "red");
        return;
    }

    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.", "red");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match!", "red");
        return;
    }

    let students = JSON.parse(
        localStorage.getItem("campusStudents")
    ) || [];

    const existingStudent = students.find(
        student => student.regNo.toLowerCase() === regNo.toLowerCase()
    );

    if (existingStudent) {
        showMessage("Register number already exists!", "red");
        return;
    }

    students.push({
        name,
        regNo,
        email,
        department,
        password
    });

    localStorage.setItem("campusStudents", JSON.stringify(students));

    showMessage("Registration successful! Please login.", "green");

    registerForm.reset();

    setTimeout(showLogin, 1500);
});

// Student Login
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const regNo = document.getElementById("loginRegNo").value.trim();
    const password = document.getElementById("loginPassword").value;

    const students = JSON.parse(
        localStorage.getItem("campusStudents")
    ) || [];

    const student = students.find(
        item =>
            item.regNo.toLowerCase() === regNo.toLowerCase() &&
            item.password === password
    );

    if (student) {

        localStorage.setItem(
            "loggedInStudent",
            JSON.stringify(student)
        );

        showMessage(
            "Login successful! Welcome " + student.name,
            "green"
        );

        // Correct dashboard path
        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 1000);

    } else {
        showMessage(
            "Invalid register number or password!",
            "red"
        );
    }
});
