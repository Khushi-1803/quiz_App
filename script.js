const questions = [
    
    {
        question: 'What is the output of 2 ** 3 in Python?',
        answers: [
            { text: '6', correct: false },
            { text: '8', correct: true },
            { text: '9', correct: false },
            { text: '5', correct: false }
        ]
    },
    {
        question: 'Which data structure uses LIFO (Last In, First Out)?',
        answers: [
            { text: 'Queue', correct: false },
            { text: 'Array', correct: false },
            { text: 'Stack', correct: true },
            { text: 'Linked List', correct: false }
        ]
    },
    {
        question: 'What is the derivative of sin(x)?',
        answers: [
            { text: 'cos(x)', correct: true },
            { text: '-cos(x)', correct: false },
            { text: '-sin(x)', correct: false },
            { text: 'tan(x)', correct: false }
        ]
    },
    {
        question: 'Which of the following is **not** a primitive data type in Java?',
        answers: [
            { text: 'int', correct: false },
            { text: 'boolean', correct: false },
            { text: 'String', correct: true },
            { text: 'char', correct: false }
        ]
    },
    {
        question: 'In Big O notation, what is the time complexity of binary search?',
        answers: [
            { text: 'O(n)', correct: false },
            { text: 'O(log n)', correct: true },
            { text: 'O(n log n)', correct: false },
            { text: 'O(1)', correct: false }
        ]
    },
    {
        question: 'Which sorting algorithm is generally fastest for large datasets?',
        answers: [
            { text: 'Bubble Sort', correct: false },
            { text: 'Quick Sort', correct: true },
            { text: 'Selection Sort', correct: false },
            { text: 'Insertion Sort', correct: false }
        ]
    },
    {
        question: 'What is the smallest prime number?',
        answers: [
            { text: '0', correct: false },
            { text: '1', correct: false },
            { text: '2', correct: true },
            { text: '3', correct: false }
        ]
    },
    {
        question: 'Which planet is known as the Red Planet?',
        answers: [
            { text: 'Venus', correct: false },
            { text: 'Mars', correct: true },
            { text: 'Jupiter', correct: false },
            { text: 'Mercury', correct: false }
        ]
    },
    {
        question: 'Which keyword is used to define a function in Python?',
        answers: [
            { text: 'function', correct: false },
            { text: 'fun', correct: false },
            { text: 'def', correct: true },
            { text: 'lambda', correct: false }
        ]
    },
    {
        question: 'In C, which of these is used to dynamically allocate memory?',
        answers: [
            { text: 'alloc()', correct: false },
            { text: 'malloc()', correct: true },
            { text: 'calloc()', correct: false },
            { text: 'new', correct: false }
        ]
    },
    {
        question: 'Which gas do plants absorb from the atmosphere?',
        answers: [
            { text: 'Oxygen', correct: false },
            { text: 'Carbon Dioxide', correct: true },
            { text: 'Nitrogen', correct: false },
            { text: 'Hydrogen', correct: false }
        ]
    },
    {
        question: 'How many bytes are in an integer in most 32-bit systems?',
        answers: [
            { text: '2', correct: false },
            { text: '4', correct: true },
            { text: '8', correct: false },
            { text: '1', correct: false }
        ]
    },
    {
        question: 'Which of the following is used to define a class in JavaScript?',
        answers: [
            { text: 'function', correct: false },
            { text: 'define', correct: false },
            { text: 'class', correct: true },
            { text: 'object', correct: false }
        ]
    },
    {
        question: 'Which is NOT a valid time complexity?',
        answers: [
            { text: 'O(n^2)', correct: false },
            { text: 'O(log n)', correct: false },
            { text: 'O(n!)', correct: false },
            { text: 'O(n^n^n)', correct: true }
        ]
    },
    {
        question: 'What is Newton’s second law of motion?',
        answers: [
            { text: 'F = m / a', correct: false },
            { text: 'F = m * a', correct: true },
            { text: 'F = a / m', correct: false },
            { text: 'F = m + a', correct: false }
        ]
    },
    {
        question: 'Which data structure is used in BFS (Breadth First Search)?',
        answers: [
            { text: 'Stack', correct: false },
            { text: 'Queue', correct: true },
            { text: 'Tree', correct: false },
            { text: 'Graph', correct: false }
        ]
    },
    {
        question: 'What is the result of 7 % 3 in most programming languages?',
        answers: [
            { text: '2', correct: true },
            { text: '1', correct: false },
            { text: '3', correct: false },
            { text: '0', correct: false }
        ]
    },
    {
        question: 'Which one is **not** an OOP principle?',
        answers: [
            { text: 'Encapsulation', correct: false },
            { text: 'Inheritance', correct: false },
            { text: 'Compilation', correct: true },
            { text: 'Polymorphism', correct: false }
        ]
    },
    {
        question: 'Which algorithm is used to find the shortest path in a weighted graph?',
        answers: [
            { text: 'DFS', correct: false },
            { text: 'BFS', correct: false },
            { text: 'Dijkstra\'s Algorithm', correct: true },
            { text: 'Prim\'s Algorithm', correct: false }
        ]
    },
    {
        question: 'Which number system does a computer use?',
        answers: [
            { text: 'Decimal', correct: false },
            { text: 'Binary', correct: true },
            { text: 'Octal', correct: false },
            { text: 'Hexadecimal', correct: false }
        ]
    }


];

const questionElement = document.getElementById("question")
const answerButton = document.getElementById("answer_button")
const nextButton = document.getElementById("next_btn")

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex=0;
    score  = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState()
    let currentQuestion = questions[currentQuestionIndex]
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer)
    });

}
function resetState(){
    nextButton.style.display = "none"
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild)
    }
}
function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct")
        score++;
    }else{
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerButton.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    })
    nextButton.style.display = "block"
 }
 function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!` 
    nextButton.innerHTML = 'Play again'
    nextButton.style.display = 'block'
 }
 function handleNextButton(){
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    }else{
        showScore();
    }
 }
nextButton.addEventListener("click",()=>{
    if (currentQuestionIndex < questions.length) {
        handleNextButton();

    }else{
        startQuiz();
    }
})
 
startQuiz()
