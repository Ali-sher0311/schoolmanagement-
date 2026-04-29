const complaintsList = document.getElementById("complaintsList");

function loadComplaints() {
  const complaints = JSON.parse(localStorage.getItem("complaints")) || [];
  complaintsList.innerHTML = "";

  if (complaints.length === 0) {
    complaintsList.innerHTML = "<li>No complaints</li>";
    return;
  }

  complaints.forEach(c => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${c.studentName} (Roll: ${c.rollNumber}) | Class: ${c.class}</strong><br>
      ${c.complaint}<br>
      <button onclick="resolveComplaint(${c.id})">Resolve</button>
      <hr>
    `;
    complaintsList.appendChild(li);
  });
}

// ---------- Resolve Complaint ----------
function resolveComplaint(id) {
  let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

  const index = complaints.findIndex(c => c.id === id);
  if (index === -1) return;

  // Mark as resolved
  complaints[index].resolved = true;

  localStorage.setItem("complaints", JSON.stringify(complaints));

  alert(`Complaint from ${complaints[index].studentName} resolved!`);

  loadComplaints();
}

// Initial load
loadComplaints();
