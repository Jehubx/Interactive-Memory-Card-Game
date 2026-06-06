"use strict";

// Selectors
const cardDisplayField = document.getElementById("field");
const selectBoardSize = document.getElementById("selectBoardSize");
const attemptsDisplay = document.getElementById("attempts");
const matchesDisplay = document.getElementById("matches");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const highScoresPopup = document.getElementById("highScoresPopup");
const highScoresList = document.getElementById("highScoresList");
const closeBtnIcon = document.querySelector(".close-btn");
const closeBtn = document.getElementById("closeBtn");

// Variables
let boardClass;
let flippedCards = [];
let matchedCards = [];
let attempts = 0;
let matches = 0;
let startTime;
let timerInterval;
let totalPairs;
let score = 0;
let currentLevel = "";
let clickEnabled = true; // Flag to control click events

// Greet player
window.onload = function () {
    greetPlayer();
};

// Greet player function
function greetPlayer() {
    let playerName = localStorage.getItem("playerName");
    if (!playerName) {
        playerName = prompt("Please enter your name:");
        if (playerName) {
            localStorage.setItem("playerName", playerName);
            alert(`Welcome, ${playerName}!`);
        } else {
            playerName = "Anonymous Player";
            localStorage.setItem("playerName", playerName);
            alert(`Welcome, ${playerName}!`);
        }
    } else {
        alert(`Welcome back, ${playerName}!`);
    }
}

// Card class
class Card {
    constructor(cardObject) {
        this.card1 = cardObject.card1;
        this.card2 = cardObject.card2;
        this.set = cardObject.set;
        this.sound = cardObject.sound;
    }
}

// Function to play sound
function playSound(fileName) {
    const audio = new Audio(`sound/${fileName}`);
    audio.play();
}

// Shuffle array
function shuffle(array) {
    let m = array.length;
    while (m) {
        const i = Math.floor(Math.random() * m--);
        [array[m], array[i]] = [array[i], array[m]];
    }
    return array;
}

// Fetch cards from JSON
fetch("json/cards.json")
    .then((response) => response.json())
    .then((data) => {
        const myCardArray = data.map((card) => new Card(card));
        selectBoardSize.addEventListener("change", (event) => onSelectBoardSize(event, myCardArray));
    })
    .catch((error) => console.error("Error loading card data:", error));

// Timer functions
function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(updateTime, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function updateTime() {
    const elapsed = Date.now() - startTime;
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
    timeDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

// Start/reset game
function startGame() {
    attempts = 0;
    matches = 0;
    matchedCards = [];
    score = 0;
    updateStats();
    startTimer();
}

function updateStats() {
    attemptsDisplay.textContent = attempts;
    matchesDisplay.textContent = matches;
    scoreDisplay.textContent = score;
}

// Board size selection
function onSelectBoardSize(event, myCardArray) {
    const boardSize = event.target.value;
    let customCardArray;

    if (boardSize === "4") {
        boardClass = "board4";
        customCardArray = myCardArray.slice(0, 8);
        currentLevel = "level4";
    } else if (boardSize === "5") {
        boardClass = "board5";
        customCardArray = myCardArray.slice(0, 12);
        currentLevel = "level5";
    } else if (boardSize === "6") {
        boardClass = "board6";
        customCardArray = myCardArray.slice(0, 18);
        currentLevel = "level6";
    }

    const cardSet = shuffle([...customCardArray, ...customCardArray]);
    totalPairs = customCardArray.length;
    populateField(cardSet);
    startGame();
}

function populateField(cardSet) {
    cardDisplayField.innerHTML = "";
    cardSet.forEach((card, index) => {
        const tile = document.createElement("div");
        const cardImage = document.createElement("img");
        const cover = document.createElement("img");

        cardImage.src = `img/${card.card1}.jpg`;
        cardImage.setAttribute("name", card.card1);
        cardImage.dataset.index = index;

        cover.src = "img/cover.png";
        cover.className = "covered";

        tile.className = boardClass;
        tile.appendChild(cardImage);
        tile.appendChild(cover);

        cardDisplayField.appendChild(tile);
    });

    // Add event listener for cards
    cardDisplayField.addEventListener("click", onCardClick);
}

// Handle card clicks
function onCardClick(event) {
    if (!clickEnabled || event.target.className !== "covered") return;

    event.target.className = "uncovered";
    flippedCards.push(event.target);

    // Play sound for the flipped card
    const cardName = event.target.previousElementSibling.getAttribute("name");
    const cardSound = `${cardName}.wav`;
    playSound(cardSound);

    if (flippedCards.length === 2) {
        // Disable further clicks temporarily
        clickEnabled = false;

        attempts++;
        updateStats();

        const card1 = flippedCards[0].previousElementSibling.getAttribute("name");
        const card2 = flippedCards[1].previousElementSibling.getAttribute("name");

        if (card1 === card2) {
            matches++;
            updateStats();
            playSound("match.wav"); // Play match sound
            setTimeout(() => {
                flippedCards.forEach((card) => (card.parentNode.style.visibility = "hidden"));
                flippedCards = [];
                clickEnabled = true; // Re-enable clicks
                if (matches === totalPairs) {
                    stopTimer();
                    calculateScore();
                    showHighScores();
                }
            }, 500);
        } else {
            setTimeout(() => {
                flippedCards.forEach((card) => (card.className = "covered"));
                flippedCards = [];
                clickEnabled = true; // Re-enable clicks
            }, 1000);
        }
    }
}

// Calculate and display score
function calculateScore() {
    const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
    const baseScore = totalPairs * 100;
    const timePenalty = elapsedSeconds * 2;
    const attemptPenalty = attempts * 5;
    score = Math.max(0, baseScore - timePenalty - attemptPenalty);
    updateStats();
}

// Show high scores
function showHighScores() {
    let highScores = JSON.parse(localStorage.getItem(currentLevel)) || [];
    highScores.push({ player: localStorage.getItem("playerName"), score });
    highScores.sort((a, b) => b.score - a.score).splice(5);

    localStorage.setItem(currentLevel, JSON.stringify(highScores));

    highScoresList.innerHTML = highScores
        .map((entry) => `<li>${entry.player}: ${entry.score}</li>`)
        .join("");
    highScoresPopup.style.display = "block";
}

// Close high scores popup
function closeHighScoresPopup() {
    highScoresPopup.style.display = "none";
}

// Event listeners for closing high scores popup
document.addEventListener("DOMContentLoaded", () => {
    closeBtnIcon.addEventListener("click", closeHighScoresPopup);
    closeBtn.addEventListener("click", closeHighScoresPopup);
});
