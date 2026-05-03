const signupForm = document.getElementById('signupForm');
const signupName = document.getElementById('signupName');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const messageContainer = document.getElementById('messageContainer');

// Email Regular Expression
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = signupName.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPassword.value.trim();

    // 1. Check for empty fields
    if (!name || !email || !password) {
        showMessage('All inputs are required', 'error');
        return;
    }

    // 2. Validate email format
    if (!emailRegex.test(email)) {
        showMessage('Email is not valid', 'error');
        return;
    }

    // 3. Get existing users
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // 4. Check if email already exists
    const userExists = users.some(user => user.email.toLowerCase() === email.toLowerCase());
    if (userExists) {
        showMessage('Email already exists', 'error');
        return;
    }

    // 5. Save user
    const newUser = {
        name: name,
        email: email,
        password: password
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // 6. Success message and redirect
    showMessage('Success', 'success');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
});

function showMessage(text, type) {
    messageContainer.innerHTML = `<p class="${type}-msg">${text}</p>`;
}
