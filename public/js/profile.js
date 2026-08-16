const BASE_API_URL = '/api/v1'
const token = localStorage.getItem('jobTrackerToken');

if (!token) {
  alert('Please log in to view this page.');
  window.location.href = '/login.html';
}


axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;


const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phoneNumber');
const careerGoalsInput = document.getElementById('careerGoals');
const profileMessage = document.getElementById('profileMessage');


async function loadProfile() {
  try {
    const response = await axios.get(`${BASE_API_URL}/users/profile`);
    const user = response.data.data;

    
    firstNameInput.value = user.firstName || '';
    lastNameInput.value = user.lastName || '';
    emailInput.value = user.email || '';
    phoneInput.value = user.phoneNumber || '';
    careerGoalsInput.value = user.careerGoals || '';
  } catch (error) {
    console.error('Failed to load profile', error);
    if (error.response?.status === 401) {
      localStorage.removeItem('jobTrackerToken');
      window.location.href = '/login.html';
    }
  }
}


loadProfile();

document.getElementById('profileForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const saveBtn = document.getElementById('saveProfileBtn');
  
  saveBtn.textContent = 'Saving...';
  saveBtn.disabled = true;
  profileMessage.style.display = 'none';

  try {
    const payload = {
      firstName: firstNameInput.value,
      lastName: lastNameInput.value,
      phoneNumber: phoneInput.value,
      careerGoals: careerGoalsInput.value
    };

    await axios.put(`${BASE_API_URL}/users/profile`, payload);
    
    profileMessage.textContent = 'Profile updated successfully!';
    profileMessage.style.color = '#00796b'; 
    profileMessage.style.display = 'block';
  } catch (error) {
    profileMessage.textContent = error.response?.data?.message || 'Failed to update profile.';
    profileMessage.style.color = '#d32f2f'; 
    profileMessage.style.display = 'block';
  } finally {
    saveBtn.textContent = 'Save';
    saveBtn.disabled = false;
  }
});


document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem('jobTrackerToken');
  window.location.href = '/login.html';
});


document.getElementById('savePasswordBtn').addEventListener('click', () => {
  alert('Change Password endpoint coming soon!');
});

document.getElementById('deleteAccountBtn').addEventListener('click', () => {
  const confirmDelete = confirm('Are you sure you want to delete your account? This action cannot be undone.');
  if (confirmDelete) {
    alert('Delete Account endpoint coming soon!');
  }
});