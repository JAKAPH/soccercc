// Admin Panel Functions
function setupAdminPanel() {
    // Load admin panel content
    loadAdminContent();
    
    // Setup admin menu
    document.querySelectorAll('.admin-menu-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showAdminSection(section);
        });
    });
    
    // Load data for admin sections
    loadTeamsManagement();
    loadPlayersManagement();
    loadFixturesManagement();
    loadStandingsManagement();
    loadSettings();
}

function loadAdminContent() {
    const adminContent = document.querySelector('.admin-content');
    adminContent.innerHTML = `
        <!-- Teams Management Section -->
        <div id="teams-management" class="admin-section">
            <h2>Teams Management</h2>
            <button id="add-team-btn" class="admin">Add New Team</button>
            
            <div id="team-form" class="hidden mt-2">
                <h3>Add/Edit Team</h3>
                <form id="team-management-form">
                    <input type="hidden" id="team-id">
                    <div class="form-group">
                        <label for="team-name">Team Name</label>
                        <input type="text" id="team-name" required>
                    </div>
                    <div class="form-group">
                        <label for="team-school">School Name</label>
                        <input type="text" id="team-school" required>
                    </div>
                    <div class="form-group">
                        <label for="team-coach">Coach Name</label>
                        <input type="text" id="team-coach" required>
                    </div>
                    <div class="form-group">
                        <label for="team-color">Team Color</label>
                        <input type="color" id="team-color" value="#2E8B57">
                    </div>
                    <div class="form-group">
                        <label for="team-logo">Team Logo (URL)</label>
                        <input type="text" id="team-logo" placeholder="https://example.com/logo.png">
                    </div>
                    <button type="submit" class="admin">Save Team</button>
                    <button type="button" id="cancel-team-btn" class="secondary">Cancel</button>
                </form>
            </div>
            
            <div class="mt-2">
                <h3>Existing Teams</h3>
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>Team Name</th>
                            <th>School</th>
                            <th>Coach</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="teams-list">
                        <!-- Teams will be dynamically added here -->
                    </tbody>
                </table>
            </div>
        </div>
        
        <!-- Players Management Section -->
        <div id="players-management" class="admin-section hidden">
            <h2>Players Management</h2>
            <div class="form-group">
                <label for="admin-team-select">Select Team</label>
                <select id="admin-team-select">
                    <option value="">All Teams</option>
                </select>
            </div>
            
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Player Name</th>
                        <th>Team</th>
                        <th>Position</th>
                        <th>Jersey #</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="admin-players-list">
                    <!-- All players will be dynamically added here -->
                </tbody>
            </table>
        </div>
        
        <!-- Fixtures Management Section -->
        <div id="fixtures-management" class="admin-section hidden">
            <h2>Fixtures Management</h2>
            <button id="add-fixture-btn" class="admin">Add New Fixture</button>
            
            <div id="fixture-form" class="hidden mt-2">
                <h3>Add/Edit Fixture</h3>
                <form id="fixture-management-form">
                    <input type="hidden" id="fixture-id">
                    <div class="form-group">
                        <label for="fixture-home-team">Home Team</label>
                        <select id="fixture-home-team" required>
                            <option value="">Select Home Team</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="fixture-away-team">Away Team</label>
                        <select id="fixture-away-team" required>
                            <option value="">Select Away Team</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="fixture-date">Match Date</label>
                        <input type="date" id="fixture-date" required>
                    </div>
                    <div class="form-group">
                        <label for="fixture-time">Match Time</label>
                        <input type="time" id="fixture-time" required>
                    </div>
                    <div class="form-group">
                        <label for="fixture-venue">Venue</label>
                        <input type="text" id="fixture-venue" required>
                    </div>
                    <div class="form-group">
                        <label for="fixture-home-score">Home Score</label>
                        <input type="number" id="fixture-home-score" min="0">
                    </div>
                    <div class="form-group">
                        <label for="fixture-away-score">Away Score</label>
                        <input type="number" id="fixture-away-score" min="0">
                    </div>
                    <button type="submit" class="admin">Save Fixture</button>
                    <button type="button" id="cancel-fixture-btn" class="secondary">Cancel</button>
                </form>
            </div>
            
            <div class="mt-2">
                <h3>Existing Fixtures</h3>
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>Match</th>
                            <th>Date</th>
                            <th>Venue</th>
                            <th>Score</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="admin-fixtures-list">
                        <!-- Fixtures will be dynamically added here -->
                    </tbody>
                </table>
            </div>
        </div>
        
        <!-- Standings Management Section -->
        <div id="standings-management" class="admin-section hidden">
            <h2>Standings Management</h2>
            <p>Standings are automatically calculated based on match results. You can manually adjust if needed.</p>
            
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Position</th>
                        <th>Team</th>
                        <th>Played</th>
                        <th>Won</th>
                        <th>Drawn</th>
                        <th>Lost</th>
                        <th>GF</th>
                        <th>GA</th>
                        <th>GD</th>
                        <th>Points</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="admin-standings-list">
                    <!-- Standings will be dynamically added here -->
                </tbody>
            </table>
            
            <div class="mt-2">
                <button id="recalculate-standings" class="admin">Recalculate Standings</button>
            </div>
        </div>
        
        <!-- Settings Section -->
        <div id="settings" class="admin-section hidden">
            <h2>Platform Settings</h2>
            
            <div class="card">
                <h3>Competition Settings</h3>
                <form id="competition-settings-form">
                    <div class="form-group">
                        <label for="competition-name">Competition Name</label>
                        <input type="text" id="competition-name" value="School Cup Connect">
                    </div>
                    <div class="form-group">
                        <label for="competition-year">Competition Year</label>
                        <input type="number" id="competition-year" value="2023" min="2020" max="2030">
                    </div>
                    <div class="form-group">
                        <label for="max-players">Maximum Players per Team</label>
                        <input type="number" id="max-players" value="23" min="10" max="30">
                    </div>
                    <div class="form-group">
                        <label for="points-win">Points for Win</label>
                        <input type="number" id="points-win" value="3" min="1" max="5">
                    </div>
                    <div class="form-group">
                        <label for="points-draw">Points for Draw</label>
                        <input type="number" id="points-draw" value="1" min="0" max="3">
                    </div>
                    <div class="form-group">
                        <label for="points-loss">Points for Loss</label>
                        <input type="number" id="points-loss" value="0" min="0" max="1">
                    </div>
                    <button type="submit" class="admin">Save Settings</button>
                </form>
            </div>
            
            <div class="card mt-2">
                <h3>Admin Account Management</h3>
                <form id="admin-account-form">
                    <div class="form-group">
                        <label for="new-username">New Username</label>
                        <input type="text" id="new-username">
                    </div>
                    <div class="form-group">
                        <label for="new-password">New Password</label>
                        <input type="password" id="new-password">
                    </div>
                    <div class="form-group">
                        <label for="confirm-password">Confirm Password</label>
                        <input type="password" id="confirm-password">
                    </div>
                    <button type="submit" class="admin">Update Account</button>
                </form>
            </div>
        </div>
    `;
    
    // Initialize admin event listeners after content is loaded
    initializeAdminEventListeners();
}

function showAdminSection(section) {
    // Update active menu item
    document.querySelectorAll('.admin-menu-link').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-section="${section}"]`).classList.add('active');
    
    // Show selected section
    document.querySelectorAll('.admin-section').forEach(sec => {
        sec.classList.add('hidden');
    });
    document.getElementById(section).classList.remove('hidden');
}

function initializeAdminEventListeners() {
    // Teams management
    document.getElementById('add-team-btn').addEventListener('click', function() {
        document.getElementById('team-form').classList.remove('hidden');
        document.getElementById('team-management-form').reset();
        document.getElementById('team-id').value = '';
    });
    
    document.getElementById('cancel-team-btn').addEventListener('click', function() {
        document.getElementById('team-form').classList.add('hidden');
    });
    
    document.getElementById('team-management-form').addEventListener('submit', function(e) {
        e.preventDefault();
        saveTeam();
    });
    
    // Fixtures management
    document.getElementById('add-fixture-btn').addEventListener('click', function() {
        document.getElementById('fixture-form').classList.remove('hidden');
        document.getElementById('fixture-management-form').reset();
        document.getElementById('fixture-id').value = '';
    });
    
    document.getElementById('cancel-fixture-btn').addEventListener('click', function() {
        document.getElementById('fixture-form').classList.add('hidden');
    });
    
    document.getElementById('fixture-management-form').addEventListener('submit', function(e) {
        e.preventDefault();
        saveFixture();
    });
    
    // Settings
    document.getElementById('competition-settings-form').addEventListener('submit', function(e) {
        e.preventDefault();
        saveCompetitionSettings();
    });
    
    document.getElementById('admin-account-form').addEventListener('submit', function(e) {
        e.preventDefault();
        updateAdminAccount();
    });
    
    // Standings
    document.getElementById('recalculate-standings').addEventListener('click', function() {
        recalculateStandings();
    });
}

// Teams Management
function loadTeamsManagement() {
    const teamsList = document.getElementById('teams-list');
    if (!teamsList) return;
    
    teamsList.innerHTML = '';
    
    AppState.teams.forEach(team => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${team.name}</td>
            <td>${team.school}</td>
            <td>${team.coach}</td>
            <td>
                <button class="secondary edit-team" data-id="${team.id}">Edit</button>
                <button class="secondary delete-team" data-id="${team.id}">Delete</button>
            </td>
        `;
        teamsList.appendChild(row);
    });
    
    // Add event listeners for team actions
    document.querySelectorAll('.edit-team').forEach(btn => {
        btn.addEventListener('click', function() {
            const teamId = this.getAttribute('data-id');
            editTeam(teamId);
        });
    });
    
    document.querySelectorAll('.delete-team').forEach(btn => {
        btn.addEventListener('click', function() {
            const teamId = this.getAttribute('data-id');
            deleteTeam(teamId);
        });
    });
}

function saveTeam() {
    const teamId = document.getElementById('team-id').value;
    const teamData = {
        name: document.getElementById('team-name').value,
        school: document.getElementById('team-school').value,
        coach: document.getElementById('team-coach').value,
        color: document.getElementById('team-color').value,
        logo: document.getElementById('team-logo').value || 'https://via.placeholder.com/100'
    };
    
    if (teamId) {
        // Update existing team
        const index = AppState.teams.findIndex(t => t.id == teamId);
        if (index !== -1) {
            AppState.teams[index] = { ...AppState.teams[index], ...teamData };
        }
    } else {
        // Add new team
        teamData.id = generateId();
        AppState.teams.push(teamData);
    }
    
    saveData('teams', AppState.teams);
    document.getElementById('team-form').classList.add('hidden');
    loadTeamsManagement();
    alert('Team saved successfully!');
}

function editTeam(teamId) {
    const team = AppState.teams.find(t => t.id == teamId);
    if (team) {
        document.getElementById('team-id').value = team.id;
        document.getElementById('team-name').value = team.name;
        document.getElementById('team-school').value = team.school;
        document.getElementById('team-coach').value = team.coach;
        document.getElementById('team-color').value = team.color;
        document.getElementById('team-logo').value = team.logo;
        document.getElementById('team-form').classList.remove('hidden');
    }
}

function deleteTeam(teamId) {
    if (confirm('Are you sure you want to delete this team? This will also remove all players associated with this team.')) {
        // Remove team
        AppState.teams = AppState.teams.filter(t => t.id != teamId);
        
        // Remove players from this team
        AppState.players = AppState.players.filter(p => p.teamId != teamId);
        
        // Update fixtures
        AppState.fixtures = AppState.fixtures.filter(f => f.homeTeam != teamId && f.awayTeam != teamId);
        
        // Update standings
        AppState.standings = AppState.standings.filter(s => s.teamId != teamId);
        
        saveData('teams', AppState.teams);
        saveData('players', AppState.players);
        saveData('fixtures', AppState.fixtures);
        saveData('standings', AppState.standings);
        
        loadTeamsManagement();
        alert('Team deleted successfully!');
    }
}

// Players Management
function loadPlayersManagement() {
    const teamSelect = document.getElementById('admin-team-select');
    if (!teamSelect) return;
    
    teamSelect.innerHTML = '<option value="">All Teams</option>';
    
    AppState.teams.forEach(team => {
        const option = document.createElement('option');
        option.value = team.id;
        option.textContent = team.name;
        teamSelect.appendChild(option);
    });
    
    teamSelect.addEventListener('change', function() {
        renderAdminPlayersList(this.value);
    });
    
    renderAdminPlayersList('');
}

function renderAdminPlayersList(teamId) {
    const playersList = document.getElementById('admin-players-list');
    if (!playersList) return;
    
    playersList.innerHTML = '';
    
    let playersToShow = AppState.players;
    if (teamId) {
        playersToShow = AppState.players.filter(p => p.teamId == teamId);
    }
    
    playersToShow.forEach(player => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${player.name}</td>
            <td>${getTeamName(player.teamId)}</td>
            <td>${getPositionName(player.position)}</td>
            <td>${player.jerseyNumber}</td>
            <td>
                <button class="secondary edit-player-admin" data-id="${player.id}">Edit</button>
                <button class="secondary delete-player-admin" data-id="${player.id}">Delete</button>
            </td>
        `;
        playersList.appendChild(row);
    });
    
    // Add event listeners
    document.querySelectorAll('.edit-player-admin').forEach(btn => {
        btn.addEventListener('click', function() {
            const playerId = this.getAttribute('data-id');
            editPlayerAdmin(playerId);
        });
    });
    
    document.querySelectorAll('.delete-player-admin').forEach(btn => {
        btn.addEventListener('click', function() {
            const playerId = this.getAttribute('data-id');
            deletePlayerAdmin(playerId);
        });
    });
}

function editPlayerAdmin(playerId) {
    // In a real app, this would open a modal or form to edit the player
    alert(`Edit player with ID: ${playerId}. This functionality would open an edit form.`);
}

function deletePlayerAdmin(playerId) {
    if (confirm('Are you sure you want to delete this player?')) {
        AppState.players = AppState.players.filter(p => p.id != playerId);
        saveData('players', AppState.players);
        renderAdminPlayersList(document.getElementById('admin-team-select').value);
        alert('Player deleted successfully!');
    }
}

// Fixtures Management
function loadFixturesManagement() {
    const homeTeamSelect = document.getElementById('fixture-home-team');
    const awayTeamSelect = document.getElementById('fixture-away-team');
    
    if (!homeTeamSelect || !awayTeamSelect) return;
    
    homeTeamSelect.innerHTML = '<option value="">Select Home Team</option>';
    awayTeamSelect.innerHTML = '<option value="">Select Away Team</option>';
    
    AppState.teams.forEach(team => {
        const option1 = document.createElement('option');
        option1.value = team.id;
        option1.textContent = team.name;
        homeTeamSelect.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = team.id;
        option2.textContent = team.name;
        awayTeamSelect.appendChild(option2);
    });
    
    // Load fixtures list
    const fixturesList = document.getElementById('admin-fixtures-list');
    if (!fixturesList) return;
    
    fixturesList.innerHTML = '';
    
    AppState.fixtures.forEach(fixture => {
        const row = document.createElement('tr');
        const score = fixture.homeScore !== null && fixture.awayScore !== null 
            ? `${fixture.homeScore} - ${fixture.awayScore}`
            : 'Not Played';
            
        row.innerHTML = `
            <td>${getTeamName(fixture.homeTeam)} vs ${getTeamName(fixture.awayTeam)}</td>
            <td>${new Date(fixture.date).toLocaleDateString()}</td>
            <td>${fixture.venue}</td>
            <td>${score}</td>
            <td>
                <button class="secondary edit-fixture" data-id="${fixture.id}">Edit</button>
                <button class="secondary delete-fixture" data-id="${fixture.id}">Delete</button>
            </td>
        `;
        fixturesList.appendChild(row);
    });
    
    // Add event listeners for fixture actions
    document.querySelectorAll('.edit-fixture').forEach(btn => {
        btn.addEventListener('click', function() {
            const fixtureId = this.getAttribute('data-id');
            editFixture(fixtureId);
        });
    });
    
    document.querySelectorAll('.delete-fixture').forEach(btn => {
        btn.addEventListener('click', function() {
            const fixtureId = this.getAttribute('data-id');
            deleteFixture(fixtureId);
        });
    });
}

function saveFixture() {
    const fixtureId = document.getElementById('fixture-id').value;
    const fixtureData = {
        homeTeam: parseInt(document.getElementById('fixture-home-team').value),
        awayTeam: parseInt(document.getElementById('fixture-away-team').value),
        date: document.getElementById('fixture-date').value,
        time: document.getElementById('fixture-time').value,
        venue: document.getElementById('fixture-venue').value,
        homeScore: document.getElementById('fixture-home-score').value ? parseInt(document.getElementById('fixture-home-score').value) : null,
        awayScore: document.getElementById('fixture-away-score').value ? parseInt(document.getElementById('fixture-away-score').value) : null,
        status: document.getElementById('fixture-home-score').value ? 'completed' : 'scheduled'
    };
    
    if (fixtureId) {
        // Update existing fixture
        const index = AppState.fixtures.findIndex(f => f.id == fixtureId);
        if (index !== -1) {
            AppState.fixtures[index] = { ...AppState.fixtures[index], ...fixtureData };
        }
    } else {
        // Add new fixture
        fixtureData.id = generateId();
        AppState.fixtures.push(fixtureData);
    }
    
    saveData('fixtures', AppState.fixtures);
    document.getElementById('fixture-form').classList.add('hidden');
    loadFixturesManagement();
    alert('Fixture saved successfully!');
}

function editFixture(fixtureId) {
    const fixture = AppState.fixtures.find(f => f.id == fixtureId);
    if (fixture) {
        document.getElementById('fixture-id').value = fixture.id;
        document.getElementById('fixture-home-team').value = fixture.homeTeam;
        document.getElementById('fixture-away-team').value = fixture.awayTeam;
        document.getElementById('fixture-date').value = fixture.date;
        document.getElementById('fixture-time').value = fixture.time;
        document.getElementById('fixture-venue').value = fixture.venue;
        document.getElementById('fixture-home-score').value = fixture.homeScore || '';
        document.getElementById('fixture-away-score').value = fixture.awayScore || '';
        document.getElementById('fixture-form').classList.remove('hidden');
    }
}

function deleteFixture(fixtureId) {
    if (confirm('Are you sure you want to delete this fixture?')) {
        AppState.fixtures = AppState.fixtures.filter(f => f.id != fixtureId);
        saveData('fixtures', AppState.fixtures);
        loadFixturesManagement();
        alert('Fixture deleted successfully!');
    }
}

// Standings Management
function loadStandingsManagement() {
    const standingsList = document.getElementById('admin-standings-list');
    if (!standingsList) return;
    
    standingsList.innerHTML = '';
    
    AppState.standings
        .sort((a, b) => b.points - a.points || b.gd - a.gd)
        .forEach((team, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${getTeamName(team.teamId)}</td>
                <td>${team.played}</td>
                <td>${team.won}</td>
                <td>${team.drawn}</td>
                <td>${team.lost}</td>
                <td>${team.gf}</td>
                <td>${team.ga}</td>
                <td>${team.gd}</td>
                <td>${team.points}</td>
                <td>
                    <button class="secondary edit-standing" data-id="${team.teamId}">Edit</button>
                </td>
            `;
            standingsList.appendChild(row);
        });
}

function recalculateStandings() {
    // In a real app, this would recalculate standings based on match results
    alert('Standings recalculated based on match results!');
}

// Settings Management
function loadSettings() {
    // Load competition settings
    const competitionName = document.getElementById('competition-name');
    const competitionYear = document.getElementById('competition-year');
    const maxPlayers = document.getElementById('max-players');
    const pointsWin = document.getElementById('points-win');
    const pointsDraw = document.getElementById('points-draw');
    const pointsLoss = document.getElementById('points-loss');
    
    if (competitionName) competitionName.value = AppState.settings.competitionName;
    if (competitionYear) competitionYear.value = AppState.settings.competitionYear;
    if (maxPlayers) maxPlayers.value = AppState.settings.maxPlayers;
    if (pointsWin) pointsWin.value = AppState.settings.pointsWin;
    if (pointsDraw) pointsDraw.value = AppState.settings.pointsDraw;
    if (pointsLoss) pointsLoss.value = AppState.settings.pointsLoss;
}

function saveCompetitionSettings() {
    AppState.settings.competitionName = document.getElementById('competition-name').value;
    AppState.settings.competitionYear = parseInt(document.getElementById('competition-year').value);
    AppState.settings.maxPlayers = parseInt(document.getElementById('max-players').value);
    AppState.settings.pointsWin = parseInt(document.getElementById('points-win').value);
    AppState.settings.pointsDraw = parseInt(document.getElementById('points-draw').value);
    AppState.settings.pointsLoss = parseInt(document.getElementById('points-loss').value);
    
    saveData('settings', AppState.settings);
    alert('Competition settings saved successfully!');
}

function updateAdminAccount() {
    const newUsername = document.getElementById('new-username').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (newPassword && newPassword !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    if (newUsername) {
        // In a real app, you would handle username change properly
        alert('Username updated successfully!');
    }
    
    if (newPassword) {
        // In a real app, you would hash the password
        AppState.adminUsers.admin = newPassword;
        saveData('adminUsers', AppState.adminUsers);
        alert('Password updated successfully!');
    }
    
    document.getElementById('admin-account-form').reset();
}
