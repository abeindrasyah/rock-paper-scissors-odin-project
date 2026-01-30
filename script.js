function getComputerChoice() {
  let randomNum = Math.floor(Math.random() * 10);

  if (randomNum <= 3) {
    return "rock";
  } else if (randomNum <= 6) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  return prompt("Choose between rock, paper, scissors");
}

function playGames(round = 5) {
  humanScore = 0;
  computerScore = 0;
  function playRound(humanChoice, computerChoice) {
    humanChoice = getHumanChoice().toLowerCase();
    computerChoice = getComputerChoice();

    let roundResult;

    if (humanChoice === "rock" && computerChoice === "paper") {
      computerScore += 1;
      roundResult =`"You lose! Paper beats Rock"`;
      console.log(roundResult);
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
      computerScore += 1;
      roundResult = `"You lose! Scissors beats Paper"`;
      console.log(roundResult);
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
      computerScore += 1;
      roundResult= `"You lose! Rock beats Scissors"`;
      console.log(roundResult);
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
      humanScore += 1;
      roundResult = `"You Win! Rock beats Scissors"`;
      console.log(roundResult);
    } else if (humanChoice === "paper" && computerChoice === "rock") {
      humanScore += 1;
      roundResult = `"You Win! Paper beats Rock"`;
      console.log(roundResult);
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
      humanScore += 1;
      roundResult = `"You Win! Scissors beats Paper"`;
      console.log(roundResult);
    } else {
      roundResult = '"Draw!"';
      console.log(roundResult);
    }
  }
  for (let i = 1; i <= round; i++) {j
    playRound();
  }
  
  if(humanScore > computerScore) {
    return `You Won The Game!. You beat the computer. Your score is ${humanScore} and computer ${computerScore} after ${round} rounds.`
  } else if(humanScore < computerScore) {
    return `You Lost The Game!. Computer beats you. Your score is ${humanScore} and computer's score is ${computerScore} after ${round} rounds.`
  } else {
    return `The Game is a Draw. You and computer have the same score ${humanScore} for ${round} rounds`
  }
}
