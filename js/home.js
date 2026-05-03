const userNameDisplay = document.getElementById('userNameDisplay');
const logoutBtn = document.getElementById('logoutBtn');

// 1. Check if user is logged in
const sessionUser = localStorage.getItem('sessionUser');

if (!sessionUser) {
    // If not logged in, redirect to login page
    window.location.href = 'index.html';
} else {
    // Display welcome message
    userNameDisplay.innerText = `Welcome ${sessionUser}`;
}

// 2. Handle logout
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('sessionUser');
    window.location.href = 'index.html';
});
