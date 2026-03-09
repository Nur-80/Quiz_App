// Quiz Questions Array - Total 10 Questions
const questions = [
    {
        question: "HTML full form?", // Question 1
        answers:[
            {text:"Home Tool Markup Language", correct:false},
            {text:"Hyperlinks Text Mark Language", correct:false},
            {text:"Hyper Text Markup Language", correct:true},
            {text:"None", correct:false}
        ]
    },
    {
        question: "CSS used for?", // Question 2
        answers:[
            {text:"Style", correct:true},
            {text:"Structure", correct:false},
            {text:"Database", correct:false},
            {text:"Server", correct:false}
        ]
    },
    {
        question: "JavaScript is?", // Question 3
        answers:[
            {text:"Database", correct:false},
            {text:"Server", correct:false},
            {text:"Browser", correct:false},
            {text:"Programming Language", correct:true}
        ]
    },
    {
        question: "HTML headings are defined with the h? to h? tags?", // Question 4
        answers:[
            {text:"h1--h10", correct:false},
            {text:"h1--h6", correct:true},
            {text:"h0--h7", correct:false},
            {text:"h1--h5", correct:false}
        ]
    },
    {
        question: "Which CSS property changes text color?", // Question 5
        answers:[
            {text:"color", correct:true},
            {text:"font-color", correct:false},
            {text:"text-color", correct:false},
            {text:"background-color", correct:false}
        ]
    },
    {
        question: "Which symbol is used for comments in JavaScript?", // Question 6
        answers:[
            {text:"*", correct:false},
            {text:"//", correct:true},
            {text:"-", correct:false},
            {text:"#", correct:false}
        ]
    },
    {
        question: "Which CSS property adds space inside an element?", // Question 7
        answers:[
            {text:"margin", correct:false},
            {text:"border", correct:false},
            {text:"spacing", correct:false},
            {text:"padding", correct:true}
        ]
    },
    {
        question: "Which HTML attribute specifies alternate text for an image?", // Question 8
        answers:[
            {text:"alt", correct:true},
            {text:"title", correct:false},
            {text:"src", correct:false},
            {text:"longdesc", correct:false}
        ]
    },
    {
        question: "Which HTML attribute is used to define inline styles?", // Question 9
        answers:[
            {text:"font", correct:false},
            {text:"styles", correct:false},
            {text:"style", correct:true},
            {text:"class", correct:false}
        ]
    },
    {
        question: "How do you write 'Hello World' in an alert box in JavaScript?", // Question 10
        answers:[
            {text:"alertBox('Hello World')", correct:false},
            {text:"alert('Hello World')", correct:true},
            {text:"msg('Hello World')", correct:false},
            {text:"msgBox('Hello World')", correct:false}
        ]
    },
    {
        question: "Which operator is used to assign a value in JavaScript?",  // Question 11
        answers:[
            {text:"=", correct:true},
            {text:"==", correct:false},
            {text:"===", correct:false},
            {text:"+=", correct:false}
        ]
    },
];


const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const questionNumber = document.getElementById("question-number");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML = currentQuestion.question;
    questionNumber.innerHTML = "Question " + questionNo + " of " + questions.length;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect){
        selectedBtn.style.background = "green";
        score++;
    }
    else{
        selectedBtn.style.background = "red";
    }

    Array.from(answerButtons.children).forEach(button=>{
        if(button.dataset.correct === "true"){
            button.style.background = "green";
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = "Your Score: " + score + " / " + questions.length;
    questionNumber.innerHTML = "";
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
});

startQuiz();