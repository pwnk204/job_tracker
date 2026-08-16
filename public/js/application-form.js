const BASE_API_URL = "/api/v1";

const token = localStorage.getItem("jobTrackerToken");
if (!token) {
  window.location.href = "/login.html";
}
axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

// Mode Detection
const urlParams = new URLSearchParams(window.location.search);
const appId = urlParams.get("id");
const isEditMode = !!appId;

// DOM Elements
const pageTitle = document.getElementById("pageTitle");
const submitBtn = document.getElementById("submitBtn");
const errorMsg = document.getElementById("appErrorMsg");

// Initialize Page based on Mode ---
if (isEditMode) {
 
  pageTitle.textContent = "Edit Application";
  submitBtn.textContent = "Update Application";

  // Fetch existing data
  loadApplicationData(appId);
}

async function loadApplicationData(id) {
  try {
    const response = await axios.get(`${BASE_API_URL}/applications/${id}`);
    const app = response.data.data;

    document.getElementById("companyName").value = app.companyName || "";
    document.getElementById("jobTitle").value = app.jobTitle || "";
    document.getElementById("location").value = app.location || "";
    document.getElementById("expectedSalary").value = app.expectedSalary || "";
    document.getElementById("status").value = app.status || "Saved";
    document.getElementById("jobUrl").value = app.jobUrl || "";
    document.getElementById("appliedDate").value = app.appliedDate || "";
    document.getElementById("followUpDate").value = app.followUpDate || "";
    document.getElementById("resumeUrl").value = app.resumeUrl || "";
    document.getElementById("coverLetterUrl").value = app.coverLetterUrl || "";
  } catch (error) {
    console.error("Failed to load application", error);
    alert("Could not load the application. It may have been deleted.");
    window.location.href = "/dashboard.html";
  }
}

// Handle Form Submission ---
document
  .getElementById("applicationForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    submitBtn.textContent = isEditMode ? "Updating..." : "Saving...";
    submitBtn.disabled = true;
    errorMsg.style.display = "none";

    const payload = {
      companyName: document.getElementById("companyName").value,
      jobTitle: document.getElementById("jobTitle").value,
      location: document.getElementById("location").value,
      expectedSalary: document.getElementById("expectedSalary").value,
      status: document.getElementById("status").value,
      jobUrl: document.getElementById("jobUrl").value,
      appliedDate: document.getElementById("appliedDate").value || undefined,
      followUpDate: document.getElementById("followUpDate").value || undefined,
      resumeUrl: document.getElementById("resumeUrl").value,
      coverLetterUrl: document.getElementById("coverLetterUrl").value,
    };

    try {
      if (isEditMode) {
        await axios.put(`${BASE_API_URL}/applications/${appId}`, payload);
      } else {
        await axios.post(`${BASE_API_URL}/applications`, payload);
      }

      window.location.href = "/dashboard.html";
    } catch (error) {
      errorMsg.textContent =
        error.response?.data?.message || "Something went wrong.";
      errorMsg.style.display = "block";

      submitBtn.textContent = isEditMode
        ? "Update Application"
        : "Save Application";
      submitBtn.disabled = false;
    }
  });
