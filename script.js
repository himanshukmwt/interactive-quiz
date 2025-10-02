const quizData = [
    {
        question: "What is the capital of France?",
        a: "London",
        b: "Berlin",
        c: "Paris",
        d: "Madrid",
        correct: "c"
    },
    {
        question: "Which language runs in a browser?",
        a: "Java",
        b: "C",
        c: "Python",
        d: "JavaScript",
        correct: "d"
    },
    {
        question: "What does CSS stand for?",
        a: "Central Style Sheets",
        b: "Cascading Style Sheets",
        c: "Cascading Simple Sheets",
        d: "Creative Style Sheets",
        correct: "b"
    },
    {
        question: "Which company developed JavaScript?",
        a: "Microsoft",
        b: "Netscape",
        c: "Google",
        d: "Apple",
        correct: "b"
    },
    {
        question: "Inside which HTML element do we put the JavaScript?",
        a: "<script>",
        b: "<js>",
        c: "<javascript>",
        d: "<code>",
        correct: "a"
    },
    {
        question: "Which operator is used for strict equality in JavaScript?",
        a: "==",
        b: "===",
        c: "=",
        d: "!=",
        correct: "b"
    },
    {
        question: "How do you create a function in JavaScript?",
        a: "function myFunction() {}",
        b: "function = myFunction() {}",
        c: "create function myFunction() {}",
        d: "def myFunction() {}",
        correct: "a"
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        a: "class",
        b: "id",
        c: "style",
        d: "font",
        correct: "c"
    },
    {
        question: "Which CSS property is used to change the text color?",
        a: "text-color",
        b: "font-color",
        c: "color",
        d: "text-style",
        correct: "c"
    },
    {
        question: "How do you write a comment in JavaScript?",
        a: "<!-- This is a comment -->",
        b: "// This is a comment",
        c: "/* This is a comment */",
        d: "Both B and C",
        correct: "d"
    },
    {
        question: "Which method is used to add an element at the end of an array in JavaScript?",
        a: "push()",
        b: "pop()",
        c: "shift()",
        d: "unshift()",
        correct: "a"
    },
    {
        question: "Which HTML tag is used to display an image?",
        a: "<image>",
        b: "<img>",
        c: "<src>",
        d: "<picture>",
        correct: "b"
    },
    {
        question: "Which CSS property controls the spacing between lines of text?",
        a: "line-height",
        b: "letter-spacing",
        c: "text-spacing",
        d: "word-spacing",
        correct: "a"
    },
    {
        question: "What will `console.log(typeof NaN)` output in JavaScript?",
        a: "number",
        b: "NaN",
        c: "undefined",
        d: "object",
        correct: "a"
    },
    {
        question: "Which HTML element is used to define the title of a document?",
        a: "<head>",
        b: "<title>",
        c: "<meta>",
        d: "<header>",
        correct: "b"
    }
];
let currentQuiz = 0;
let score = 0;

const questionEl = document.getElementById('question');
const answerBtns = document.querySelectorAll('.answer-btn');
const nextBtn = document.getElementById('next');
const quizEl = document.getElementById('quiz');
const resultEl = document.getElementById('result');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restart');

function loadQuiz(){
    deSelectAnswer();
    const currentQuizData=quizData[currentQuiz];
    questionEl.innerText=currentQuizData.question;
    answerBtns[0].innerText=currentQuizData.a;
    answerBtns[1].innerText=currentQuizData.b;
    answerBtns[2].innerText=currentQuizData.c;
    answerBtns[3].innerText=currentQuizData.d;
};

function deSelectAnswer(){
    answerBtns.forEach(
        btn=>btn.classList.remove("selected")
    );
};

answerBtns.forEach(btn=>
    btn.addEventListener("click", ()=>{
        deSelectAnswer();
        btn.classList.add("selected");
    })
);

nextBtn.addEventListener("click", ()=>{
    const selectedBtn=document.querySelector(".selected");
    if(!selectedBtn) return alert("Please select an option");

    if(selectedBtn.id==quizData[currentQuiz].correct){
        score++;
    }
    currentQuiz++;
    if(currentQuiz<quizData.length){
        loadQuiz();
    }
    else{
        quizEl.style.display= 'none';
        resultEl.style.display='block';
        scoreEl.innerText= `${score} / ${quizData.length}`;
    };
});

restartBtn.addEventListener("click",()=>{
    currentQuiz=0;
    score=0;
    quizEl.style.display= 'block';
    resultEl.style.display='none';
    loadQuiz();
});

loadQuiz();