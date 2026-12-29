
const form = document.getElementById("complaintForm");
const formMessage = document.getElementById("formMessage");
const successBox = document.getElementById("successBox");
const trackingIdElement = document.getElementById("trackingId");

const student = JSON.parse(
    localStorage.getItem("loggedInStudent") || "null"
);

// Check login
if (!student) {
    window.location.href = "../login.html";
}

// Submit complaint
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.getElementById("complaintTitle").value.trim();
    const category = document.getElementById("category").value;
    const priority = document.getElementById("priority").value;
    const description = document.getElementById("description").value.trim();
    const anonymous = document.getElementById("anonymous").checked;

    if (!title || !category || !priority || !description) {
        formMessage.textContent = "Please fill all required fields.";
        return;
    }

    let complaints = [];

    try {
        complaints = JSON.parse(
            localStorage.getItem("campusComplaints") || "[]"
        );

        if (!Array.isArray(complaints)) {
            complaints = [];
        }
    } catch {
        complaints = [];
    }

    // Generate unique tracking ID
    let trackingId;

    do {
        trackingId = "CC-" + Date.now() + "-" +
            Math.floor(Math.random() * 1000);
    } while (complaints.some(item => item.trackingId === trackingId));

    const newComplaint = {
        trackingId: trackingId,
        title: title,
        category: category,
        priority: priority,
        description: description,
        anonymous: anonymous,
        studentName: anonymous ? "Anonymous" : student.name,
        regNo: student.regNo,
        status: "Pending",
        createdAt: new Date().toISOString()
    };

    complaints.push(newComplaint);

    localStorage.setItem(
        "campusComplaints",
        JSON.stringify(complaints)
    );

    // Show success message
    form.style.display = "none";
    formMessage.textContent = "";
    trackingIdElement.textContent = trackingId;
    successBox.classList.remove("hidden");
});
