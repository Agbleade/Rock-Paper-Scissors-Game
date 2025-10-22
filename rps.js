let rockButton = document.getElementById('rock')
let paperButton = document.getElementById('paper')
let scissorsButton = document.getElementById('scissors')
let resetButton = document.getElementById('reset')
let lists = document.getElementById('list')
let count = 5;

rockButton.addEventListener('click', function() 
 {playGame('rock')

  
})
paperButton.addEventListener('click', function () {
  playGame('paper')
})
scissorsButton.addEventListener('click', function() {
  playGame('scissors')
})

resetButton.addEventListener('click', function() {
  localStorage.removeItem('lists')
  localStorage.removeItem('score');
  score = {
  win:0 ,
  loss:0 ,
  tie: 0 ,
  message: " " ,
  result: " ",
  currscore: 0
}
alert(`Scores have been RESET !!!`)
document.getElementById('list').innerHTML = ""
count = 5;
  }
)

let score = JSON.parse(localStorage.getItem('score'))||
{
  win:0 ,
  loss:0 ,
  tie: 0 ,
  message: " " ,
  result: " ",
  currscore: 0
}




function playGame(userchoice) {


  let compchoice = computerMove();
  if (userchoice === "rock") {
    if (compchoice=== "rock") {
      score.tie += 1;
      score.result = "tie"
    }
    else if (compchoice === "paper") {
      score.loss += 1;
      score.result = "lose"
      score.currscore += -1;
    }
    else if (compchoice === "scissors") {
      score.win += 1;
      score.currscore += 1;
      score.result = "win"
    }
  }

  else if (userchoice === "paper") {
    if (compchoice=== "rock") {
      score.win += 1;
      score.result = "win"
      score.currscore += 1;
    }
    else if (compchoice === "paper") {
      score.tie += 1;
      score.result = "tie"
    }
    else if (compchoice === "scissors") {
      score.loss += 1;
      score.result = "lose"
      score.currscore += -1;
    }  
  }

  else if (userchoice === "scissors") {
    if (compchoice=== "rock") {
      score.loss += 1;
      score.result = "lose"
      score.currscore += -1;
    }
    else if (compchoice === "paper") {
      score.win += 1;
      score.result = "win"
      score.currscore += 1;
    }
    else if (compchoice === "scissors") {
      score.tie += 1;
      score.result = "tie"
    }
  }
  score.message = `You played: ${userchoice} and Computer played: ${compchoice} ; You ${score.result}
  Wins: ${score.win} ; Losses: ${score.loss} ; Tie: ${score.tie}
  Total Score: ${score.currscore}  `
//alert(score.message)
  let textNode = document.createTextNode(`${score.message}`)
  let singlelist = document.createElement('li')
  singlelist.appendChild(textNode);
  lists.appendChild(singlelist);

localStorage.setItem('score',JSON.stringify(score))
localStorage.setItem('list',lists.innerHTML)
  if (count === 2) {
    alert('NB: Your next play is your last allowed attempt')
  }
count -= 1;
if(count === 0) {
  if (score.currscore > 0) {
    alert(`You Won!. Wins: ${score.win} Losses: ${score.loss} Tie: ${score.tie}
      Final Score: ${score.currscore}`)
  }
  else if (score.currscore < 0) {
    alert(`You lost!. Wins: ${score.win} Losses: ${score.loss} Tie: ${score.tie}
      Final Score: ${score.currscore}`)
  }
  else {
    alert(`You tie!. Wins: ${score.win} Losses: ${score.loss} Tie: ${score.tie}
      Final Score: ${score.currscore}`)
  }
  localStorage.removeItem('lists')
  localStorage.removeItem('score');
  score = {
  win:0 ,
  loss:0 ,
  tie: 0 ,
  message: " " ,
  result: " ",
  currscore: 0
  }
  document.getElementById('list').innerHTML = ""
  count = 5;
}
}

function computerMove() {
  let randomNumber = Math.random();
  let compchoice;
  if (randomNumber < 1/3) {
    compchoice = "rock"
  }
  else if (randomNumber < 2/3) {
    compchoice = "paper"
  }
  else {
    compchoice = "scissors"
  }
  return compchoice;

}



