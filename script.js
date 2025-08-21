const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Logged in as ' + document.getElementById('username').value);
});