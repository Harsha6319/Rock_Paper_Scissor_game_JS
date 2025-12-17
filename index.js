const rock = "https://sihoonathan.github.io/rock-paper-scissors/assets/img/rock2.png";
const paper = "https://sihoonathan.github.io/rock-paper-scissors/assets/img/paper2.png";
const scissor = "https://sihoonathan.github.io/rock-paper-scissors/assets/img/scissors2.png";

const userScore = document.querySelector('#userScore');
const computerScore = document.querySelector('#computerScore');
const userImg = document.querySelector('#userImg');
const computerImg = document.querySelector('#computerImg');
const Rounds = document.querySelector('#Rounds');
const winCard = document.querySelector('#winCard');

let rockBtn = document.querySelector('#rockBtn');
let paperBtn = document.querySelector('#paperBtn');
let scissorBtn = document.querySelector('#scissorBtn');
let Restart = document.querySelector('#Restart')

rockBtn.addEventListener('click', () => {
    userImg.src=rock;
    randomChoice();
    winner(userImg.src,randomChoice());
});
paperBtn.addEventListener('click', () => {
    userImg.src=paper;
    randomChoice();
    winner(userImg.src,randomChoice());
});
scissorBtn.addEventListener('click', () => {
    userImg.src=scissor;
    randomChoice();
    winner(userImg.src,randomChoice());
});
Restart.addEventListener('click', () => {
    restart()
})


function randomChoice() {
    let choices = [rock, paper, scissor];
    let computerChoiceIndex = Math.floor(Math.random()*choices.length);
    let computerChoice = choices[computerChoiceIndex];
    computerImg.src=computerChoice;
    return computerImg.src;
}

function winner(userImgsrc,computerImgsrc) {
    if ((userImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/rock2.png" && computerImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/scissors2.png") || (userImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/paper2.png" && computerImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/rock2.png") || (userImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/scissors2.png" && computerImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/paper2.png")) {
        winCard.textContent="You Won! Computer Lost!";
        userScore.textContent=parseInt(userScore.textContent) + 1;
    } else if ((userImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/scissors2.png" && computerImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/rock2.png") || (userImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/rock2.png" && computerImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/paper2.png") || (userImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/paper2.png" && computerImgsrc==="https://sihoonathan.github.io/rock-paper-scissors/assets/img/scissors2.png")) {
        winCard.textContent="You Lost! Computer Won!";
        computerScore.textContent=parseInt(computerScore.textContent) + 1;
    } else {
        winCard.textContent-"Tie!";
    }
    Rounds.textContent=parseInt(Rounds.textContent) + 1;
}

function restart() {
    userScore.textContent=0
    computerScore.textContent=0
    Rounds.textContent=0
    winCard.textContent="Game Restarted!"
}
