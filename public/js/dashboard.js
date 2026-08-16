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

  try {
    const response = await axios.get(`${BASE_API_URL}/applications`);
    const applications = response.data.data;

    tableBody.innerHTML = "";

    if (applications.length === 0) {
      noDataMsg.style.display = "block";
      return;
    }

    applications.forEach((app) => {
      const tr = document.createElement("tr");

      // Determine CSS class for the status badge
      const statusClass = `status-${app.status.toLowerCase()}`;

      const dateText = app.appliedDate ? app.appliedDate : "-";
      const followUpDate = app.followUpDate ? followUpDate : "-";

      tr.innerHTML = `
        <td><strong>${app.companyName}</strong></td>
        <td>${app.jobTitle}</td>
        <td>${app.location}</td>
        <td>${app.expectedSalary}</td>
        <td><span class="status-badge ${statusClass}">${app.status}</span></td>
        <td>${dateText}</td>
        <td>${followUpDate}</td>
        <td>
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

loadApplications();
