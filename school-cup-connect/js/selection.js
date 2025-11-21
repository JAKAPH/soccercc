// Team Selection Functions
function setupTeamSelection() {
    const matchSelect = document.getElementById('match-select');
    matchSelect.innerHTML = '<option value="">Select a match</option>';
    
    AppState.fixtures.forEach(fixture => {
        const option = document.createElement('option');
        option.value = fixture.id;
        option.textContent = `${getTeamName(fixture.homeTeam)} vs ${getTeamName(fixture.awayTeam)} - ${new Date(fixture.date).toLocaleDateString()}`;
        matchSelect.appendChild(option);
    });

    matchSelect.addEventListener('change', function() {
        const matchId = this.value;
        if (matchId) {
            document.getElementById('selection-interface').classList.remove('hidden');
            renderTeamSelectionInterface(matchId);
        } else {
            document.getElementById('selection-interface').classList.add('hidden');
        }
    });
}

function renderTeamSelectionInterface(matchId) {
    const availablePlayers = document.getElementById('available-players');
    const selectedPlayers = document.getElementById('selected-players');
    
    availablePlayers.innerHTML = '';
    selectedPlayers.innerHTML = '';

    // Check if we already have a selection for this match
    const existingSelection = AppState.teamSelections[matchId] || { startingXI: [], substitutes: [] };

    // For coach view, only show players from their team
    const myTeamName = "Greenwood High";
    const myTeam = AppState.teams.find(t => t.name === myTeamName);
    const myPlayers = myTeam ? AppState.players.filter(p => p.teamId === myTeam.id) : [];

    myPlayers.forEach(player => {
        const isSelected = existingSelection.startingXI.includes(player.id) || 
                         existingSelection.substitutes.includes(player.id);
        
        if (!isSelected) {
            const playerElement = createPlayerSelectionElement(player, false);
            availablePlayers.appendChild(playerElement);
        }
    });

    // Add existing selections
    existingSelection.startingXI.forEach(playerId => {
        const player = AppState.players.find(p => p.id === playerId);
        if (player) {
            const playerElement = createPlayerSelectionElement(player, true);
            selectedPlayers.appendChild(playerElement);
        }
    });

    existingSelection.substitutes.forEach(playerId => {
        const player = AppState.players.find(p => p.id === playerId);
        if (player) {
            const playerElement = createPlayerSelectionElement(player, true);
            selectedPlayers.appendChild(playerElement);
        }
    });

    // Make players draggable
    makePlayersDraggable();
}

function createPlayerSelectionElement(player, isSelected) {
    const element = document.createElement('div');
    element.className = 'player-item';
    element.setAttribute('data-player-id', player.id);
    element.setAttribute('draggable', 'true');
    element.innerHTML = `
        <strong>${player.name}</strong><br>
        <small>#${player.jerseyNumber} | ${getPositionName(player.position)}</small>
    `;
    return element;
}

function makePlayersDraggable() {
    const playerItems = document.querySelectorAll('.player-item');
    
    playerItems.forEach(item => {
        item.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', this.getAttribute('data-player-id'));
        });
    });

    const dropZones = document.querySelectorAll('.player-pool, .selected-team');
    
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '#f0f0f0';
        });
        
        zone.addEventListener('dragleave', function() {
            this.style.backgroundColor = '';
        });
        
        zone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '';
            
            const playerId = parseInt(e.dataTransfer.getData('text/plain'));
            const playerElement = document.querySelector(`[data-player-id="${playerId}"]`);
            
            if (playerElement && this.contains(playerElement) === false) {
                this.appendChild(playerElement);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const submitTeamBtn = document.getElementById('submit-team');
    if (submitTeamBtn) {
        submitTeamBtn.addEventListener('click', function() {
            const matchId = document.getElementById('match-select').value;
            const selectedPlayersContainer = document.getElementById('selected-players');
            const selectedPlayerElements = selectedPlayersContainer.querySelectorAll('.player-item');
            
            const selectedPlayerIds = Array.from(selectedPlayerElements).map(el => 
                parseInt(el.getAttribute('data-player-id'))
            );

            // For demo, we'll just save all selected players (in a real app, you'd separate starting XI and subs)
            AppState.teamSelections[matchId] = {
                startingXI: selectedPlayerIds.slice(0, 11),
                substitutes: selectedPlayerIds.slice(11)
            };
            
            saveData('teamSelections', AppState.teamSelections);
            alert('Team sheet submitted successfully!');
        });
    }
});
