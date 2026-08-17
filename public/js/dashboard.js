const BASE_API_URL = "/api/v1";
const token = localStorage.getItem("jobTrackerToken");
if (!token) {
  window.location.href = "/login.html";
}
axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

document.getElementById("logoutNavBtn").addEventListener("click", () => {
  localStorage.removeItem("jobTrackerToken");
  window.location.href = "/login.html";
});

async function loadApplications() {
  const tableBody = document.getElementById("applicationsTableBody");
  const noDataMsg = document.getElementById("noDataMsg");

  // Grab the current values from the inputs
  const searchInput = document.getElementById("searchInput").value;
  const statusFilter = document.getElementById("statusFilter").value;

  try {
    // Pass the values as query parameters in the Axios request
    const response = await axios.get("/api/v1/applications", {
      params: {
        search: searchInput,
        status: statusFilter,
      },
    });

    const applications = response.data.data;

    tableBody.innerHTML = "";

    if (applications.length === 0) {
      noDataMsg.style.display = "block";
      // If they are searching and find nothing, update the message to make sense
      noDataMsg.textContent =
        searchInput || statusFilter
          ? "No applications match your search criteria."
          : "No applications found. Add one to get started!";
      return;
    }

    noDataMsg.style.display = "none"; // Hide the message if we have data

    applications.forEach((app) => {
      const tr = document.createElement("tr");
      const statusClass = `status-${app.status.toLowerCase()}`;
      const savedDate = new Date(app.createdAt).toISOString().split("T")[0];
      const appliedDate = app.appliedDate ? app.appliedDate : "-";
      const followUpDate = app.followUpDate ? app.followUpDate : "-";

      tr.innerHTML = `
        <td><strong>${app.companyName}</strong></td>
        <td>${app.jobTitle}</td>
        <td>${app.location || "-"}</td>
        <td>${app.expectedSalary || "-"}</td>
        <td><span class="status-badge ${statusClass}">${app.status}</span></td>
        <td>${savedDate}</td>
        <td>${appliedDate}</td>
        <td>${followUpDate}</td>
        <td style="white-space: nowrap;">
          <button class="action-btn edit" onclick="window.location.href='/application-form.html?id=${app.id}'">Edit</button>
          <button class="action-btn delete" onclick="deleteApplication(${app.id})">Delete</button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  } catch (error) {
    console.error("Failed to load applications", error);
    if (error.response?.status === 401) {
      window.location.href = "/login.html";
    }
  }
}

window.deleteApplication = async function (id) {
  if (confirm("Are you sure you want to delete this application?")) {
    try {
      await axios.delete(`${BASE_API_URL}/applications/${id}`);
      loadApplications();
    } catch (error) {
      alert("Failed to delete application.");
    }
  }
};

document.getElementById("searchInput").addEventListener("input", () => {
  // 'input' fires on every keystroke, instantly filtering the table!
  loadApplications();
});

document.getElementById("statusFilter").addEventListener("change", () => {
  // 'change' fires when a new dropdown option is selected
  loadApplications();
});

// Initial load
loadApplications();
