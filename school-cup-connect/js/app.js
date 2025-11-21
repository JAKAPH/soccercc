// Main Application Navigation and Initialization

// Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Set up navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            
            if (page === 'admin' && !AppState.isAdmin) {
                navigateTo('login');
            } else {
                navigateTo(page);
            }
        });
    });

    // Logout button
    document.getElementById('logout-btn').addEventListener('click', function(e) {
        e.preventDefault();
        logout();
    });

    // Initialize the application
    initializeSampleData();
    checkAdminAuth();
    updateDashboard();
});

function navigateTo(page) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const navLink = document.querySelector(`[data-page="${page}"]`);
    if (navLink) {
        navLink.classList.add('active');
    }

    // Show selected page
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    document.getElementById(page).classList.add('active');

    AppState.currentPage = page;

    // Update page-specific content
    updatePageContent(page);
}

function updatePageContent(page) {
    switch(page) {
        case 'dashboard':
            updateDashboard();
            break;
        case 'teams':
            renderPlayers();
            break;
        case 'fixtures':
            renderFixtures();
            break;
        case 'standings':
            renderStandings();
            break;
        case 'selection':
            setupTeamSelection();
            break;
        case 'admin':
            setupAdminPanel();
            break;
    }
}
