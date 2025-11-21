// Fixtures Functions
function renderFixtures() {
    const container = document.getElementById('fixtures-container');
    container.innerHTML = '';

    if (AppState.fixtures.length === 0) {
        container.innerHTML = '<p>No fixtures scheduled yet.</p>';
        return;
    }

    AppState.fixtures.forEach(fixture => {
        const fixtureItem = document.createElement('div');
        fixtureItem.className = 'fixture-item';
        
        const score = fixture.homeScore !== null && fixture.awayScore !== null 
            ? `<span class="fixture-score">${fixture.homeScore} - ${fixture.awayScore}</span>`
            : '<span class="fixture-score">VS</span>';
        
        fixtureItem.innerHTML = `
            <div class="fixture-teams">
                <span class="team-name">${getTeamName(fixture.homeTeam)}</span> 
                ${score}
                <span class="team-name">${getTeamName(fixture.awayTeam)}</span>
            </div>
            <div class="fixture-details">
                ${new Date(fixture.date).toLocaleDateString()} at ${fixture.time}<br>
                ${fixture.venue}
            </div>
        `;
        container.appendChild(fixtureItem);
    });
}
