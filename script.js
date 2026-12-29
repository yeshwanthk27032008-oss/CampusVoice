
const complaintForm = document.getElementById("complaintForm");

complaintForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const registerNo = document.getElementById("registerNo").value.trim();
    const department = document.getElementById("department").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();

    if (!name || !registerNo || !department || !category || !description) {
        alert("Please fill all the fields!");
        return;
    }

    const complaintID = "CC" + Date.now().toString().slice(-6);

    const complaint = {
        id: complaintID,
        name: name,
        registerNo: registerNo,
        department: department,
        category: category,
        description: description,
        status: "Pending"
    };

    const complaints = JSON.parse(
        localStorage.getItem("campusComplaints") || "[]"
    );

    complaints.push(complaint);

    localStorage.setItem(
        "campusComplaints",
        JSON.stringify(complaints)
    );

    document.getElementById("successMessage").textContent =
        "Complaint submitted successfully! Your ID: " + complaintID;

    complaintForm.reset();

    console.log("Complaint saved:", complaint);
});

console.log("CampusCare loaded successfully!");
