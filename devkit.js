const readline = require ("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

const questions = [
    {
        question: "Who was the Father of Jesus",
        options: ["A. Joseph", "B. Matthew", "C. Judas", "D. Peter"],
        answer: "A"
    },
    {
        question: "Who is the CEO of google",
        options: ["A. Mark Zuckerburg", "B. Warren Buffet", "C. Sundar Pichai", "D. Larry Page"],
        answer: "C"
    },
    {
        question: "Which of the following is a german car",
        options: ["A. Land Rover", "B. Jeep", "C. Subaru", "D. Porsche"],
        answer: "D"
    },
    {
        question: "Who is the greatest midfielder in the world",
        options: ["A. Michael Olise", "B. Madueke", "C. Dominic Szobozlai", "D. Rodri"],
        answer: "A"
    }
]

let score = 0;
let currentQuestion = 0;
let timeLeft = 30;

// Timer
const timer = setInterval(() => {
    timeLeft--;
    process.stdout.write(`\rTime left: ${timeLeft}s`);

    if (timeLeft <= 0){
       console.log ("Time is up") 
       endGame()
    }
}, 1000);

// Ask question
function askQuestion() {
    if (currentQuestion >= questions.length) {
        endGame();
        return;
    }
const q = questions[currentQuestion]

console.log (`Question ${currentQuestion + 1}: ${q.question}`);
q.options.forEach(opt => console.log(opt));

rl.question("Your answer: ", (input) => {
    checkAnswer(input.trim().toUpperCase());   
});
}

// Check answer
function checkAnswer(input){
     const correct = questions[currentQuestion].answer

    if (input === correct) {
    console.log('Correct!');
    score ++;
} else {
    console.log(`Wrong! Correct answer was ${correct}`)
}

currentQuestion++;
askQuestion();
}

// End game
function endGame() {
    clearInterval(timer);

    console.log(`Game over!`)
    console.log(`Your score: ${score}/${questions.length}`)

     // Using array method (reduce)
  const percentage = (score / questions.length) * 100;

  console.log(`Score: ${percentage.toFixed(2)}%`);

  rl.close();
}

// ▶️ Start game
function startGame() {
  console.log("Welcome to the Trivia Game!");
  console.log("You have 30 seconds. Answer quickly!");

  askQuestion();
}

// Start
startGame();
    
