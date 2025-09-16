// Rock, paper, and scissor game demo no GUI using javascript for odin project
// Name : Muhammad Iqbal

function getComputerChoice() {
    let randomNum = Math.floor(Math.random() * 3) + 1;
    let choice = (randomNum === 1) ? "scissor" : (randomNum === 2) ? "paper" : "rock";
    return choice;
};


let humanScore = 0;
let computerScore = 0;
let message;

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


// function to play the game when clicked
function playGame(e) {
    const computerSelection = getComputerChoice();
    const yourScore = document.querySelector('.player-score span')
    const pcScore = document.querySelector('.computer-score span')
    const gameInfo = document.querySelector('.game-info');

    const [humanScore, computerScore, message] = playRound(e.target.id, computerSelection);
    gameInfo.lastElementChild.textContent = `You: ${e.target.id} Computer: Loading..`;
    setTimeout(() => {
        yourScore.textContent = humanScore;
        pcScore.textContent = computerScore;
        gameInfo.firstElementChild.textContent = message;
        gameInfo.lastElementChild.textContent = `You: ${e.target.id} \nComputer: ${computerSelection}`;
    }, 1500);
};


const selection = document.querySelectorAll('.btn-select');
selection.forEach(item => {
    item.addEventListener('click', playGame);
});




