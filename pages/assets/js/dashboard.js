
const student = JSON.parse(
    localStorage.getItem("loggedInStudent") || "null"
);

if (!student) {
    window.location.href = "../login.html";
} else {
    document.getElementById("studentName").textContent = student.name;
    document.getElementById("navStudentName").textContent = student.name;
    document.getElementById("studentRegNo").textContent = student.regNo;
    document.getElementById("studentEmail").textContent = student.email;
    document.getElementById("studentDepartment").textContent = student.department;

    let allComplaints = [];

    try {
        allComplaints = JSON.parse(
            localStorage.getItem("campusComplaints") || "[]"
        );

        if (!Array.isArray(allComplaints)) allComplaints = [];
    } catch {
        allComplaints = [];
    }

    const myComplaints = allComplaints.filter(
        complaint => complaint.regNo === student.regNo
    );

    const pending = myComplaints.filter(
        complaint => complaint.status === "Pending"
    ).length;

    const inProgress = myComplaints.filter(
        complaint => complaint.status === "In Progress"
    ).length;

    const resolved = myComplaints.filter(
        complaint => complaint.status === "Resolved"
    ).length;

    document.getElementById("totalComplaints").textContent = myComplaints.length;
    document.getElementById("pendingComplaints").textContent = pending;
    document.getElementById("resolvedComplaints").textContent = resolved;

    const complaintList = document.getElementById("complaintList");
    complaintList.innerHTML = "";

    if (myComplaints.length === 0) {
        complaintList.innerHTML = `
            <p class="empty-message">No complaints submitted yet.</p>
        `;
    } else {
        myComplaints.slice().reverse().forEach(complaint => {
            const card = document.createElement("div");
            card.className = "complaint-card";

            const status = complaint.status || "Pending";

            let statusClass = "status-pending";

            if (status === "In Progress") {
                statusClass = "status-progress";
            } else if (status === "Resolved") {
                statusClass = "status-resolved";
            }

            const title = document.createElement("h3");
            title.textContent = complaint.title || "Untitled Complaint";

            const tracking = document.createElement("p");
            tracking.textContent =
                "Tracking ID: " + (complaint.trackingId || "Not available");

            const category = document.createElement("p");
            category.textContent = "Category: " + (complaint.category || "Other");

            const priority = document.createElement("p");
            priority.textContent = "Priority: " + (complaint.priority || "Not specified");

            const description = document.createElement("p");
            description.textContent = "Description: " + (complaint.description || "");

            const statusLabel = document.createElement("span");
            statusLabel.className = "status-badge " + statusClass;
            statusLabel.textContent = status;

            const date = document.createElement("p");
            date.textContent = complaint.createdAt
                ? "Submitted: " + new Date(complaint.createdAt).toLocaleDateString()
                : "";

            card.append(
                title,
                tracking,
                category,
                priority,
                description,
                statusLabel,
                date
            );

            complaintList.appendChild(card);
        });
    }
}

document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.removeItem("loggedInStudent");
    window.location.href = "../login.html";
});
