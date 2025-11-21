// Standings Functions
function renderStandings() {
    const tableBody = document.querySelector('#standings-table tbody');
    tableBody.innerHTML = '';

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
                <td><strong>${team.points}</strong></td>
            `;
            tableBody.appendChild(row);
        });

    // For demo, add some sample top scorers
    const scorersTable = document.querySelector('#scorers-table tbody');
    scorersTable.innerHTML = `
        <tr>
            <td>James Brown</td>
            <td>Greenwood High</td>
            <td>5</td>
        </tr>
        <tr>
            <td>Michael Johnson</td>
            <td>Riverside Academy</td>
            <td>4</td>
        </tr>
        <tr>
            <td>David Wilson</td>
            <td>Greenwood High</td>
            <td>3</td>
        </tr>
    `;
}
