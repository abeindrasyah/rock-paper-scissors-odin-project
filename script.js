function getComputerChoice() {
  let randomNum = Math.floor(Math.random() * 10) + 1;

  if (randomNum <= 3) {
    return "rock";
  } else if (randomNum <= 6) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  return prompt("Choose between rock, paper, scissors", "rock");
}

humanScore = 0;
computerScore = 0;

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();

  if (humanChoice === "rock" && computerChoice === "paper") {
    computerScore += 1;
    return `"You lose! Paper beats Rock"`;
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    computerScore += 1;
    return `"You lose! Scissors beats Paper"`;
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
  computerScore += 1;
  return `"You lose! Rock beats Scissors`
} else if(humanChoice === "rock" && computerChoice === "scissors") {
  humanScore += 1;
  return `"You Win! Rock beats Scissors`
} else if(humanChoice === "paper" && computerChoice === "rock") {
  humanScore += 1;
  return `"You Win! Paper beats Rock`
} else if(humanChoice === "scissors" && computerChoice === "paper") {
  humanScore += 1;
  return `"You Win! Scissors beats Paper`
} else {
    return 'Draw!'
}
}

