const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const messageContainer = document.getElementById('messageContainer');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = loginEmail.value.trim();
    const password = loginPassword.value.trim();

    if (!email || !password) {
        showMessage('All inputs are required', 'error');
        return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Find user with matching email and password
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

    if (user) {
        // Success
        localStorage.setItem('sessionUser', user.name);
        window.location.href = 'home.html';
    } else {
        // Failure
        showMessage('incorrect email or password', 'error');
    }
});

function showMessage(text, type) {
    messageContainer.innerHTML = `<p class="${type}-msg">${text}</p>`;
}
