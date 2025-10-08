var userInput = +prompt("Guess the Right Number between 1 to 10" , "1 to 10");

var secretNum = Math.floor(Math.random()* 10) +1;

if (userInput === secretNum){
    document.write("Congrats! you guessed the right number");
} else if (userInput > secretNum) {
    document.write("congrats! you guessed the right number.<br/><br/>The number you guessed is too hight.<br/><br/>The number was" +secretNum);
} else if (userInput < secretNum) {
    document.writer("congrast! you guesssd the right number in your dream.<br/><br/>The number you guessedis too low. Just like your IQ <br/><br/>The number was" + secretNum);
} else {
    document.writer("Please Enter the right number");
}