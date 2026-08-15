const BASE_API_URL = '/api/v1/auth'

// register user
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault(); 
    
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const phoneNumber = document.getElementById('phone-number').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('registerError');
    const btn = document.getElementById('registerBtn');

    errorMsg.style.display = 'none';
    btn.textContent = 'Creating Account...';
    btn.disabled = true;

    try {
      const response = await axios.post(`${BASE_API_URL}/register`, { firstName, lastName,phoneNumber, email, password });
      
      if(response.data.sucess) {
         alert('Registration successful! Please log in.');
         window.location.href = '/login.html'; 
      }
    } catch (error) {
      
      const message = error.response?.data?.message || 'Something went wrong';
      errorMsg.textContent = message;
      errorMsg.style.display = 'block';
    } finally {
      btn.textContent = 'Sign Up';
      btn.disabled = false;
    }
  });
}

//login user
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('loginError');
    const btn = document.getElementById('loginBtn');

    errorMsg.style.display = 'none';
    btn.textContent = 'Logging In...';
    btn.disabled = true;

    try {
      const response = await axios.post(`${BASE_API_URL}/login`, { email, password });
      
      if(response.data.success) {
         localStorage.setItem('jobTrackerToken', response.data.data.token);
         alert('Login successful!');
         // window.location.href = '/dashboard.html'; 
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Invalid credentials';
      errorMsg.textContent = message;
      errorMsg.style.display = 'block';
    } finally {
      btn.textContent = 'Log In';
      btn.disabled = false;
    }
  });
}