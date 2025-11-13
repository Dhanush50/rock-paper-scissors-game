/**
 * Rock Paper Scissors Game
 * Enhanced version with animations, auto-play, and better UX
 */

// DOM Elements
const buttons = document.querySelectorAll(".choice-btn");
const resultEl = document.getElementById("result");
const playerScoreEl = document.getElementById("user-score");
const computerScoreEl = document.getElementById("computer-score");
const tieScoreEl = document.getElementById("tie-score");
const playerMoveEl = document.getElementById("player-move");
const computerMoveEl = document.getElementById("computer-move");
const resetBtn = document.getElementById("reset-btn");
const autoPlayBtn = document.getElementById("auto-play");

// Game State
let playerScore = 0;
let computerScore = 0;
let tieScore = 0;
let isAutoPlaying = false;
let autoPlayInterval;

// Emoji mappings
const emojiMap = {
    rock: "🪨",
    paper: "📄",
    scissors: "✂️"
};

// Sound effects (optional - could be added with actual audio files)
const sounds = {
    win: () => console.log('🎉 Winning sound!'),
    lose: () => console.log('💥 Losing sound!'),
    tie: () => console.log('🔔 Tie sound!')
};

/**
 * Initialize the game
 */
function init() {
    setupEventListeners();
    updateScores();
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
    // Choice buttons
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            if (!isAutoPlaying) {
                const result = playRound(button.id, computerPlay());
                updateDisplay(result);
            }
        });
    });

    // Reset button
    resetBtn.addEventListener("click", resetGame);

    // Auto-play button
    autoPlayBtn.addEventListener("click", toggleAutoPlay);
}

/**
 * Computer's random choice
 */
function computerPlay() {
    const choices = ["rock", "paper", "scissors"];
    const randomChoice = Math.floor(Math.random() * choices.length);
    return choices[randomChoice];
}

/**
 * Play a single round
 */
function playRound(playerSelection, computerSelection) {
    // Update move displays with animation
    updateMoveDisplays(playerSelection, computerSelection);

    if (playerSelection === computerSelection) {
        tieScore++;
        return { 
            type: "tie", 
            message: "It's a tie!",
            playerSelection,
            computerSelection
        };
    } else if (
        (playerSelection === "rock" && computerSelection === "scissors") ||
        (playerSelection === "paper" && computerSelection === "rock") ||
        (playerSelection === "scissors" && computerSelection === "paper")
    ) {
        playerScore++;
        return { 
            type: "win", 
            message: `You win! ${playerSelection} beats ${computerSelection}`,
            playerSelection,
            computerSelection
        };
    } else {
        computerScore++;
        return { 
            type: "lose", 
            message: `You lose! ${computerSelection} beats ${playerSelection}`,
            playerSelection,
            computerSelection
        };
    }
}

/**
 * Update move displays with animations
 */
function updateMoveDisplays(playerSelection, computerSelection) {
    // Reset animations
    playerMoveEl.classList.remove("bounce");
    computerMoveEl.classList.remove("bounce");
    
    // Force reflow
    void playerMoveEl.offsetWidth;
    void computerMoveEl.offsetWidth;
    
    // Update emojis
    playerMoveEl.textContent = emojiMap[playerSelection];
    computerMoveEl.textContent = emojiMap[computerSelection];
    
    // Add animations
    playerMoveEl.classList.add("bounce");
    computerMoveEl.classList.add("bounce");
}

/**
 * Update game display
 */
function updateDisplay(result) {
    // Update scores
    updateScores();
    
    // Update result message
    resultEl.textContent = result.message;
    resultEl.className = "result-message " + result.type;
    
    // Add pulse animation to result
    resultEl.classList.add("pulse");
    setTimeout(() => {
        resultEl.classList.remove("pulse");
    }, 300);
    
    // Play sound effect
    if (sounds[result.type]) {
        sounds[result.type]();
    }
    
    // Check for game end
    checkGameEnd();
}

/**
 * Update score displays
 */
function updateScores() {
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    tieScoreEl.textContent = tieScore;
    
    // Add animation to changed scores
    [playerScoreEl, computerScoreEl, tieScoreEl].forEach(el => {
        el.classList.add("pulse");
        setTimeout(() => el.classList.remove("pulse"), 300);
    });
}

/**
 * Check if game should end
 */
function checkGameEnd() {
    if (playerScore >= 10 || computerScore >= 10) {
        const winner = playerScore >= 10 ? "You" : "Computer";
        resultEl.textContent = `🏆 ${winner} win the game! Final score: ${playerScore}-${computerScore}`;
        resultEl.className = "result-message win";
        
        // Disable buttons
        buttons.forEach(btn => btn.disabled = true);
        
        // Stop auto-play if active
        if (isAutoPlaying) {
            toggleAutoPlay();
        }
    }
}

/**
 * Reset the game
 */
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    tieScore = 0;
    
    resultEl.textContent = "Choose your move to start playing!";
    resultEl.className = "result-message";
    
    playerMoveEl.textContent = "-";
    computerMoveEl.textContent = "-";
    
    updateScores();
    
    // Re-enable buttons
    buttons.forEach(btn => btn.disabled = false);
    
    // Stop auto-play if active
    if (isAutoPlaying) {
        toggleAutoPlay();
    }
}

/**
 * Toggle auto-play mode
 */
function toggleAutoPlay() {
    isAutoPlaying = !isAutoPlaying;
    
    if (isAutoPlaying) {
        autoPlayBtn.textContent = "Stop Auto Play";
        autoPlayBtn.style.background = "linear-gradient(145deg, #e74c3c, #c0392b)";
        
        autoPlayInterval = setInterval(() => {
            if (playerScore < 10 && computerScore < 10) {
                const choices = ["rock", "paper", "scissors"];
                const randomChoice = choices[Math.floor(Math.random() * choices.length)];
                const result = playRound(randomChoice, computerPlay());
                updateDisplay(result);
            } else {
                toggleAutoPlay();
            }
        }, 1000);
    } else {
        autoPlayBtn.textContent = "Auto Play";
        autoPlayBtn.style.background = "linear-gradient(145deg, #3498db, #2980b9)";
        clearInterval(autoPlayInterval);
    }
}

/**
 * Add keyboard controls
 */
document.addEventListener("keydown", (event) => {
    if (isAutoPlaying) return;
    
    switch(event.key.toLowerCase()) {
        case "r":
            playRound("rock", computerPlay());
            break;
        case "p":
            playRound("paper", computerPlay());
            break;
        case "s":
            playRound("scissors", computerPlay());
            break;
        case " ":
            event.preventDefault();
            resetGame();
            break;
        case "a":
            toggleAutoPlay();
            break;
    }
});

// Initialize the game when DOM is loaded
document.addEventListener("DOMContentLoaded", init);

// Export for testing (if needed)
if (typeof module !== "undefined" && module.exports) {
    module.exports = { playRound, computerPlay, resetGame };
}
