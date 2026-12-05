// Game

const minNumber = 1;
const maxNumber = 100;
const Answer = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;

let Attempts = 0;
let Guess;
let Running = true;

while(Running){
    Guess = window.prompt(`Guess a number between ${minNumber} - ${maxNumber}`);
    Guess = Number(Guess);

    if(isNaN(Guess)){
        window.alert("Please enter a valid Number");

    }
    else if(Guess < minNumber || Guess > maxNumber){
        window.alert("Please enter a valid number")
    }else{
        Attempts++;
        if(Guess < Answer){
            window.alert("Low, Try Again!");
        }
        else if(Guess > Answer){
            window.alert("High, Try Again!");
        }
        else{
            window.alert(`Correct!,The answer was ${Answer}. You took ${Attempts} attempts.`);
            Running = false;
        }
    }
}