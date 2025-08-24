document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            let accounts = JSON.parse(localStorage.getItem('accounts')) || [];

            const found = accounts.find(account => account.username === username && account.password === password);
            if (!found) {
                alert('Invalid username or password');
                return;
            }const registeredUsername = localStorage.getItem('username');
            const registeredPassword = localStorage.getItem('password');

            if (registeredUsername !== username || registeredPassword !== password) {
                alert('Invalid username or password');
                return;
            }

            localStorage.setItem('isLoggedIn', 'true');
            alert('Login successful');
            window.location.href = 'index.html';
        });
    }
});