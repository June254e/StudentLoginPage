const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const dashboard = document.getElementById('dashboard');
const studentName = document.getElementById('studentName');
const message = document.getElementById('message');

const showRegisterBtn = document.getElementById('showRegister');
const showLoginBtn = document.getElementById('showLogin');
const logoutBtn = document.getElementById('logoutBtn');

function setMessage(text, type = '') {
  message.textContent = text;
  message.className = `message ${type}`.trim();
}

function showTab(tab) {
  const registerTab = tab === 'register';
  registerForm.classList.toggle('hidden', !registerTab);
  loginForm.classList.toggle('hidden', registerTab);
  showRegisterBtn.classList.toggle('active', registerTab);
  showLoginBtn.classList.toggle('active', !registerTab);
  dashboard.classList.add('hidden');
}

async function request(path, options = {}) {
  const response = await fetch(path, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(registerForm);
  const payload = Object.fromEntries(formData.entries());

  try {
    const data = await request('/api/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    setMessage(data.message, 'success');
    registerForm.reset();
    showTab('login');
  } catch (error) {
    setMessage(error.message, 'error');
  }
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(loginForm);
  const payload = Object.fromEntries(formData.entries());

  try {
    const data = await request('/api/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    studentName.textContent = data.user.fullName;
    dashboard.classList.remove('hidden');
    registerForm.classList.add('hidden');
    loginForm.classList.add('hidden');
    showRegisterBtn.classList.remove('active');
    showLoginBtn.classList.remove('active');
    setMessage(data.message, 'success');
    loginForm.reset();
  } catch (error) {
    setMessage(error.message, 'error');
  }
});

logoutBtn.addEventListener('click', async () => {
  try {
    const data = await request('/api/logout', { method: 'POST' });
    dashboard.classList.add('hidden');
    showTab('login');
    setMessage(data.message, 'success');
  } catch (error) {
    setMessage(error.message, 'error');
  }
});

showRegisterBtn.addEventListener('click', () => {
  setMessage('');
  showTab('register');
});

showLoginBtn.addEventListener('click', () => {
  setMessage('');
  showTab('login');
});

(async function checkSession() {
  try {
    const data = await request('/api/me');
    studentName.textContent = data.user.fullName;
    dashboard.classList.remove('hidden');
    registerForm.classList.add('hidden');
    loginForm.classList.add('hidden');
    showRegisterBtn.classList.remove('active');
    showLoginBtn.classList.remove('active');
    setMessage('You are already logged in.', 'success');
  } catch {
    showTab('register');
  }
})();
