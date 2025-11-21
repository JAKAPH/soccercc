// Authentication Functions
function checkAdminAuth() {
    const isAuthenticated = localStorage.getItem('adminAuthenticated') === 'true';
    if (isAuthenticated) {
        AppState.isAdmin = true;
        document.getElementById('admin-nav-item').classList.remove('hidden');
        document.getElementById('login-nav-item').classList.add('hidden');
        document.getElementById('logout-nav-item').classList.remove('hidden');
        document.getElementById('admin-indicator').classList.remove('hidden');
    }
    return isAuthenticated;
}

function login(username, password) {
    if (AppState.adminUsers[username] && AppState.adminUsers[username] === password) {
        localStorage.setItem('adminAuthenticated', 'true');
        AppState.isAdmin = true;
        document.getElementById('admin-nav-item').classList.remove('hidden');
        document.getElementById('login-nav-item').classList.add('hidden');
        document.getElementById('logout-nav-item').classList.remove('hidden');
        document.getElementById('admin-indicator').classList.remove('hidden');
        return true;
    }
    return false;
}

function logout() {
    localStorage.setItem('adminAuthenticated', 'false');
    AppState.isAdmin = false;
    document.getElementById('admin-nav-item').classList.add('hidden');
    document.getElementById('login-nav-item').classList.remove('hidden');
    document.getElementById('logout-nav-item').classList.add('hidden');
    document.getElementById('admin-indicator').classList.add('hidden');
    
    if (AppState.currentPage === 'admin') {
        navigateTo('dashboard');
    }
}

// Login Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (login(username, password)) {
                navigateTo('admin');
            } else {
                const message = document.getElementById('login-message');
                message.textContent = 'Invalid username or password!';
                message.classList.remove('hidden');
            }
        });
    }
});
