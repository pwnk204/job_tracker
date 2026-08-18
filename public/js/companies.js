const token = localStorage.getItem("jobTrackerToken");
if (!token) {
  window.location.href = "/login.html";
}
axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

document.addEventListener("DOMContentLoaded", () => {
  loadCompanies();

  const form = document.getElementById("companyForm");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msgDiv = document.getElementById("formMessage");
    msgDiv.style.display = "none";

    const payload = {
      name: document.getElementById("name").value,
      industry: document.getElementById("industry").value,
      website: document.getElementById("website").value,
      linkedInUrl: document.getElementById("linkedInUrl").value,
      size: document.getElementById("size").value,
    };

    try {
      await axios.post("/api/v1/companies", payload);

      msgDiv.style.display = "block";
      msgDiv.style.color = "green";
      msgDiv.textContent = "Company added successfully!";

      form.reset();
      loadCompanies();
    } catch (error) {
      msgDiv.style.display = "block";
      msgDiv.style.color = "#f44336";
      msgDiv.textContent =
        error.response?.data?.message || "Failed to add company.";
    }
  });
});

async function loadCompanies() {
  const tableBody = document.getElementById("companyTableBody");

  try {
    const response = await axios.get("/api/v1/companies");
    const companies = response.data.data;

    tableBody.innerHTML = "";

    if (companies.length === 0) {
      tableBody.innerHTML =
        '<tr><td colspan="6" style="text-align: center; color: #666;">No companies added yet.</td></tr>';
      return;
    }

    companies.forEach((company) => {
      const tr = document.createElement("tr");

      
      const websiteLink = company.website
        ? `<a href="${company.website}" target="_blank" style="color: #4285f4; text-decoration: none;">Website</a>`
        : "";
      const linkedInLink = company.linkedInUrl
        ? `<a href="${company.linkedInUrl}" target="_blank" style="color: #0a66c2; text-decoration: none;">LinkedIn</a>`
        : "";
      const separator = websiteLink && linkedInLink ? " | " : "";

      
      const listingCount = company.jobListings ? company.jobListings.length : 0;

      tr.innerHTML = `
        <td><strong>${company.name}</strong></td>
        <td>${company.industry || "-"}</td>
        <td>${company.size || "-"}</td>
        <td>${websiteLink}${separator}${linkedInLink}</td>
        <td>${listingCount}</td>
        <td>
          <button class="action-btn" style="background: #e3f2fd; color: #1976d2; margin-right: 5px;" onclick="viewCompany(${company.id}, '${company.name}')">View Jobs</button>
          <button class="action-btn delete-btn" onclick="deleteCompany(${company.id})">Delete</button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  } catch (error) {
    console.error("Failed to load companies:", error);
    if (error.response?.status === 401) window.location.href = "/login.html";
  }
}

async function deleteCompany(id) {
  if (
    !confirm(
      "Are you sure you want to delete this company? Related job listings and applications may be affected.",
    )
  )
    return;

  try {
    await axios.delete(`/api/v1/companies/${id}`);
    loadCompanies();
  } catch (error) {
    alert(error.response?.data?.message || "Failed to delete company.");
  }
}

async function viewCompany(companyId, companyName) {
  document.getElementById("companyModal").style.display = "flex";
  document.getElementById("modalCompanyName").textContent = companyName;
  document.getElementById("currentCompanyId").value = companyId;

  await loadJobListings(companyId);
}

function closeModal() {
  document.getElementById("companyModal").style.display = "none";
  document.getElementById("jobListingForm").reset();
  document.getElementById("jobFormMessage").style.display = "none";
}

async function loadJobListings(companyId) {
  const tableBody = document.getElementById("jobListingTableBody");
  tableBody.innerHTML = '<tr><td colspan="3">Loading...</td></tr>';

  try {
    const response = await axios.get(
      `/api/v1/job-listings?companyId=${companyId}`,
    );
    const listings = response.data.data;

    tableBody.innerHTML = "";

    if (listings.length === 0) {
      tableBody.innerHTML =
        '<tr><td colspan="3" style="text-align: center; color: #666;">No jobs saved yet.</td></tr>';
      return;
    }

    listings.forEach((job) => {
      const link = job.jobUrl
        ? `<a href="${job.jobUrl}" target="_blank">🔗 Link</a>`
        : "-";
      tableBody.innerHTML += `
        <tr>
          <td><strong>${job.jobTitle}</strong></td>
          <td>${job.workType}</td>
          <td>${link}</td>
        </tr>
      `;
    });
  } catch (error) {
    tableBody.innerHTML =
      '<tr><td colspan="3" style="color: red;">Failed to load jobs.</td></tr>';
  }
}


document
  .getElementById("jobListingForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const msgDiv = document.getElementById("jobFormMessage");
    msgDiv.style.display = "none";

    const companyId = document.getElementById("currentCompanyId").value;

    const payload = {
      companyId: parseInt(companyId, 10),
      jobTitle: document.getElementById("jobTitle").value,
      workType: document.getElementById("workType").value,
      jobUrl: document.getElementById("jobUrl").value,
    };

    try {
      await axios.post("/api/v1/job-listings", payload);
      msgDiv.style.display = "block";
      msgDiv.style.color = "green";
      msgDiv.textContent = "Job saved!";

      document.getElementById("jobTitle").value = "";
      document.getElementById("jobUrl").value = "";

   
      await loadJobListings(companyId);
      await loadCompanies();
    } catch (error) {
      msgDiv.style.display = "block";
      msgDiv.style.color = "#f44336";
      msgDiv.textContent =
        error.response?.data?.message || "Failed to save job.";
    }
  });
