let secretNumber = Math.floor(Math.random() * 100) + 1;
let guessCount = 0;
let guesscount = 5;

document.getElementById("submit").addEventListener("click", checkGuess);

function checkGuess() {
    let userGuess = parseInt(document.getElementById("guess").value);
    guessCount++;
    guesscount--;

    if (userGuess === secretNumber) {
        document.getElementById("result").innerHTML = `Congratulations! You guessed the number in ${guessCount} attempts.`;
    }
    if(guesscount<=0){
        document.getElementById("result").innerHTML = `Game over! Reload the page to play again`;
    }
    else if (userGuess < secretNumber) {
        document.getElementById("result").innerHTML = `Too low! Try again.your remaining guesses are ${guesscount}`;
    }
    else if(userGuess  > secretNumber) {
        document.getElementById("result").innerHTML = `Too high! Try again.your remaining guesses are ${guesscount}`;
    }
   
     
}

