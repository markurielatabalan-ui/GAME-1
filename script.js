// script.js - Rock Paper Scissors Game Logic
let playerWins = 0;
let computerWins = 0;
let ties = 0;

function play(playerChoice) {
    const choices = ['Rock', 'Paper', 'Scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let resultText = '';

    if (playerChoice === computerChoice) {
        resultText = `It's a draw! Both chose ${playerChoice} 🤝`;
        ties++;
    } else if (
        (playerChoice === 'Rock' && computerChoice === 'Scissors') ||
        (playerChoice === 'Paper' && computerChoice === 'Rock') ||
        (playerChoice === 'Scissors' && computerChoice === 'Paper')
    ) {
        resultText = `You win! Computer chose ${computerChoice} 🎉`;
        playerWins++;
    } else {
        resultText = `You lose! Computer chose ${computerChoice} 😤`;
        computerWins++;
    }

    document.getElementById('result').innerText = resultText;
    updateScores();
    
    // Animation trigger (CSS handles)
    document.getElementById('result').classList.add('show');
}

function updateScores() {
    document.getElementById('playerScore').textContent = playerWins;
    document.getElementById('computerScore').textContent = computerWins;
    document.getElementById('tiesScore').textContent = ties;
}

function resetGame() {
    playerWins = 0;
    computerWins = 0;
    ties = 0;
    document.getElementById('result').innerText = 'Choose your move!';
    document.getElementById('result').classList.remove('show');
    updateScores();
}

// Initialize scores on page load
updateScores();
