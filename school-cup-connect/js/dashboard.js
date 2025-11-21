// Team Management Functions
function renderPlayers() {
    const container = document.getElementById('players-container');
    container.innerHTML = '';

    if (AppState.players.length === 0) {
        container.innerHTML = '<p>No players registered yet.</p>';
        return;
    }

    // For coach view, only show players from their team
    const myTeamName = "Greenwood High";
    const myTeam = AppState.teams.find(t => t.name === myTeamName);
    const myPlayers = myTeam ? AppState.players.filter(p => p.teamId === myTeam.id) : [];

    if (myPlayers.length === 0) {
        container.innerHTML = '<p>No players registered for your team yet.</p>';
        return;
    }

    myPlayers.forEach(player => {
        const playerCard = document.createElement('div');
        playerCard.className = 'player-card';
        
        let actionsHtml = '';
        if (AppState.isAdmin) {
            actionsHtml = `
                <div class="player-actions">
                    <button class="secondary edit-player" data-id="${player.id}">Edit</button>
                    <button class="secondary delete-player" data-id="${player.id}">Delete</button>
                </div>
            `;
        }
        
        playerCard.innerHTML = `
            ${actionsHtml}
            <div class="player-photo">
                <img src="${player.photo || 'https://via.placeholder.com/150'}" alt="${player.name}">
            </div>
            <div class="player-name">${player.name}</div>
            <div class="player-details">
                #${player.jerseyNumber} | ${getPositionName(player.position)}<br>
                ${new Date(player.dob).toLocaleDateString()}
            </div>
        `;
        container.appendChild(playerCard);
    });

    // Add event listeners for admin actions
    if (AppState.isAdmin) {
        document.querySelectorAll('.edit-player').forEach(btn => {
            btn.addEventListener('click', function() {
                const playerId = this.getAttribute('data-id');
                editPlayer(playerId);
            });
        });
        
        document.querySelectorAll('.delete-player').forEach(btn => {
            btn.addEventListener('click', function() {
                const playerId = this.getAttribute('data-id');
                deletePlayer(playerId);
            });
        });
    }
}

// Player Registration Form
document.addEventListener('DOMContentLoaded', function() {
    const addPlayerBtn = document.getElementById('add-player-btn');
    const cancelPlayerBtn = document.getElementById('cancel-player-btn');
    const playerForm = document.getElementById('player-registration-form');

    if (addPlayerBtn) {
        addPlayerBtn.addEventListener('click', function() {
            document.getElementById('player-form').classList.remove('hidden');
        });
    }

    if (cancelPlayerBtn) {
        cancelPlayerBtn.addEventListener('click', function() {
            document.getElementById('player-form').classList.add('hidden');
            document.getElementById('player-registration-form').reset();
        });
    }

    if (playerForm) {
        playerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (AppState.players.length >= AppState.settings.maxPlayers) {
                alert(`Maximum ${AppState.settings.maxPlayers} players allowed per team.`);
                return;
            }

            // For coach view, automatically assign to their team
            const myTeamName = "Greenwood High";
            const myTeam = AppState.teams.find(t => t.name === myTeamName);

            const newPlayer = {
                id: generateId(),
                name: document.getElementById('player-name').value,
                position: document.getElementById('player-position').value,
                jerseyNumber: parseInt(document.getElementById('player-jersey').value),
                dob: document.getElementById('player-dob').value,
                photo: document.getElementById('player-photo').value || 'https://via.placeholder.com/150',
                teamId: myTeam ? myTeam.id : null
            };

            AppState.players.push(newPlayer);
            saveData('players', AppState.players);
            
            renderPlayers();
            document.getElementById('player-form').classList.add('hidden');
            document.getElementById('player-registration-form').reset();
            
            alert('Player registered successfully!');
        });
    }
});

function editPlayer(playerId) {
    // Implementation for editing player
    alert(`Edit player with ID: ${playerId}`);
}

function deletePlayer(playerId) {
    if (confirm('Are you sure you want to delete this player?')) {
        AppState.players = AppState.players.filter(p => p.id != playerId);
        saveData('players', AppState.players);
        renderPlayers();
        alert('Player deleted successfully!');
    }
}
