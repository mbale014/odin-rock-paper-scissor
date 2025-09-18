// Rock, paper, and scissor game demo no GUI using javascript for odin project
// Name : Muhammad Iqbal


// function to get computer randomised choice
function getComputerChoice() {
    let randomNum = Math.floor(Math.random() * 3) + 1;
    let choice = (randomNum === 1) ? "scissor" : (randomNum === 2) ? "paper" : "rock";
    return choice;
};


let humanScore = 0;
let computerScore = 0;
let message;
let gameOver = false;


// function to play each round
function playRound(humanChoice, computerChoice) {
    if (humanChoice === 'scissor' && computerChoice === 'paper') {
        message = `You win! ${humanChoice} beats ${computerChoice}`;
        humanScore++;
    } else if (humanChoice === 'paper' && computerChoice === 'rock'){
        message = `You win! ${humanChoice} beats ${computerChoice}`
        humanScore++ ;
    } else if (humanChoice === 'rock' && computerChoice === 'scissor') {
        message = `You win! ${humanChoice} beats ${computerChoice}`;
        humanScore++ ;
    } else if (humanChoice === computerChoice) {
        message = "Draw!";
    } else {
        message = `You Lose! ${computerChoice} beats ${humanChoice}`;
        computerScore++;
    }
    return [humanScore, computerScore, message];
 
};

//Function to check winner at 5 points
function checkWinner() {
    if (humanScore === 5 || computerScore === 5) {
        setTimeout(() => {
            gameOver = true;

            const isConfirm = confirm("Game over! \nPlay again?");
            if (isConfirm) {
                humanScore = 0;
                computerScore = 0;

                const yourScore = document.querySelector('.player-score span')
                const pcScore = document.querySelector('.computer-score span')
                const gameInfo = document.querySelector('.game-info');

                yourScore.textContent = humanScore;
                pcScore.textContent = computerScore;
                
                gameInfo.firstElementChild.textContent = 'Simple rock paper and scissor game. ';
                gameInfo.children[1].textContent = 'First to 5 win';
                gameInfo.lastElementChild.textContent = 'Pick one your choice by clicking the button below to play';

                gameOver = false;
        }
        }, 1800);
        
    };
};


// function to play the game when clicked
function playGame(e) {
    const computerSelection = getComputerChoice();
    const yourScore = document.querySelector('.player-score span')
    const pcScore = document.querySelector('.computer-score span')
    const gameInfo = document.querySelector('.game-info');

    if (gameOver) {
        gameInfo.firstElementChild.textContent = 'Thank you for playing this demo';
        gameInfo.children[1].textContent = '';
        gameInfo.lastElementChild.textContent = 'made by M. Iqbal | @ Odin project'
        return;
    }else {
        const [humanScore, computerScore, message] = playRound(e.target.id, computerSelection);
        gameInfo.lastElementChild.textContent = `You: ${e.target.id} | Computer: Loading..`;
        const messageSplit = message.split(' ');
        checkWinner();
        setTimeout(() => {
            yourScore.textContent = humanScore;
            pcScore.textContent = computerScore;
            gameInfo.firstElementChild.textContent = messageSplit.slice(0,2).join(' ');
            gameInfo.children[1].textContent = messageSplit.slice(2).join(' ');
            gameInfo.lastElementChild.textContent = `You: ${e.target.id} | Computer: ${computerSelection}`;
            
        }, 1500);
    }
};


const selection = document.querySelectorAll('.btn-select');
selection.forEach(item => {
    item.addEventListener('click', playGame);
    
});




