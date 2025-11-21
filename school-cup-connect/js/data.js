// Data Models and Storage Management
const AppState = {
    currentPage: 'dashboard',
    isAdmin: false,
    players: JSON.parse(localStorage.getItem('players')) || [],
    fixtures: JSON.parse(localStorage.getItem('fixtures')) || [],
    teams: JSON.parse(localStorage.getItem('teams')) || [],
    standings: JSON.parse(localStorage.getItem('standings')) || [],
    teamSelections: JSON.parse(localStorage.getItem('teamSelections')) || {},
    settings: JSON.parse(localStorage.getItem('settings')) || {},
    adminUsers: JSON.parse(localStorage.getItem('adminUsers')) || {}
};

// Initialize sample data if empty
function initializeSampleData() {
    if (AppState.players.length === 0) {
        AppState.players = [
            {
                id: 1,
                name: "John Smith",
                position: "GK",
                jerseyNumber: 1,
                dob: "2005-03-15",
                photo: "https://via.placeholder.com/150",
                teamId: 1
            },
            {
                id: 2,
                name: "Michael Johnson",
                position: "DEF",
                jerseyNumber: 4,
                dob: "2005-07-22",
                photo: "https://via.placeholder.com/150",
                teamId: 1
            },
            {
                id: 3,
                name: "David Wilson",
                position: "MID",
                jerseyNumber: 8,
                dob: "2005-01-10",
                photo: "https://via.placeholder.com/150",
                teamId: 1
            },
            {
                id: 4,
                name: "James Brown",
                position: "FWD",
                jerseyNumber: 9,
                dob: "2005-11-05",
                photo: "https://via.placeholder.com/150",
                teamId: 1
            }
        ];
        saveData('players', AppState.players);
    }

    if (AppState.teams.length === 0) {
        AppState.teams = [
            {
                id: 1,
                name: "Greenwood High",
                school: "Greenwood High School",
                coach: "Mr. Anderson",
                color: "#2E8B57",
                logo: "https://via.placeholder.com/100"
            },
            {
                id: 2,
                name: "Riverside Academy",
                school: "Riverside Academy",
                coach: "Ms. Thompson",
                color: "#1E5A3A",
                logo: "https://via.placeholder.com/100"
            },
            {
                id: 3,
                name: "Westfield School",
                school: "Westfield School",
                coach: "Mr. Rodriguez",
                color: "#FF6B35",
                logo: "https://via.placeholder.com/100"
            }
        ];
        saveData('teams', AppState.teams);
    }

    if (AppState.fixtures.length === 0) {
        AppState.fixtures = [
            {
                id: 1,
                homeTeam: 1,
                awayTeam: 2,
                date: "2023-10-15",
                time: "14:00",
                venue: "Main Stadium",
                homeScore: null,
                awayScore: null,
                status: "scheduled"
            },
            {
                id: 2,
                homeTeam: 3,
                awayTeam: 1,
                date: "2023-10-22",
                time: "15:30",
                venue: "Westfield Ground",
                homeScore: null,
                awayScore: null,
                status: "scheduled"
            }
        ];
        saveData('fixtures', AppState.fixtures);
    }

    if (AppState.standings.length === 0) {
        AppState.standings = [
            { teamId: 1, played: 2, won: 1, drawn: 1, lost: 0, gf: 4, ga: 2, gd: 2, points: 4 },
            { teamId: 2, played: 2, won: 1, drawn: 0, lost: 1, gf: 3, ga: 3, gd: 0, points: 3 },
            { teamId: 3, played: 2, won: 0, drawn: 1, lost: 1, gf: 2, ga: 4, gd: -2, points: 1 }
        ];
        saveData('standings', AppState.standings);
    }

    if (Object.keys(AppState.settings).length === 0) {
        AppState.settings = {
            competitionName: "School Cup Connect",
            competitionYear: 2023,
            maxPlayers: 23,
            pointsWin: 3,
            pointsDraw: 1,
            pointsLoss: 0
        };
        saveData('settings', AppState.settings);
    }

    if (Object.keys(AppState.adminUsers).length === 0) {
        AppState.adminUsers = {
            admin: "password123" // In a real app, this would be hashed
        };
        saveData('adminUsers', AppState.adminUsers);
    }
}

// Utility Functions
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function generateId() {
    return Date.now();
}

function getTeamName(teamId) {
    const team = AppState.teams.find(t => t.id == teamId);
    return team ? team.name : "Unknown Team";
}

function getTeamById(teamId) {
    return AppState.teams.find(t => t.id == teamId);
}

function getPositionName(abbr) {
    const positions = {
        'GK': 'Goalkeeper',
        'DEF': 'Defender',
        'MID': 'Midfielder',
        'FWD': 'Forward'
    };
    return positions[abbr] || abbr;
}
