
const form = document.getElementById("participant-form");
const nameInput = document.getElementById("participant-name");
const participantList = document.getElementById("participant-list");
const winnerList = document.getElementById("winner-list");
const winnerName = document.getElementById("winner-name");
const drawButton = document.getElementById("draw-button");
const resetButton = document.getElementById("reset-button");

let participants = [];
let winners = [];

async function loadParticipants() {
    const response = await fetch("/api/participants");
    const data = await response.json();

    participants = data.participants;
    winners = data.winners;

    displayParticipants();
    displayWinners();
}

function displayParticipants() {
    participantList.innerHTML = "";

    participants.forEach(name => {
        const li = document.createElement("li");
        li.textContent = name;
        participantList.appendChild(li);
    });
}

function displayWinners() {
    winnerList.innerHTML = "";

    winners.forEach(name => {
        const li = document.createElement("li");
        li.textContent = name;
        winnerList.appendChild(li);
    });
}

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();

    if (!name) {
        alert("Please enter a name.");
        return;
    }

    const response = await fetch("/api/participants", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
    });

    const data = await response.json();

    if (!response.ok) {
        alert(data.error);
        return;
    }

    participants = data.participants;
    nameInput.value = "";

    displayParticipants();
});

drawButton.addEventListener("click", async function() {
    const response = await fetch("/api/draw", {
        method: "POST"
    });

    const data = await response.json();

    if (!response.ok) {
        alert(data.error);
        return;
    }

    winnerName.textContent = data.winner;

    await loadParticipants();
});

resetButton.addEventListener("click", async function() {
    if (!confirm("Are you sure you want to reset the raffle?")) {
        return;
    }

    await fetch("/api/participants", {
        method: "DELETE"
    });

    participants = [];
    winners = [];

    winnerName.textContent = "Waiting for the draw...";

    displayParticipants();
    displayWinners();
});

loadParticipants();
