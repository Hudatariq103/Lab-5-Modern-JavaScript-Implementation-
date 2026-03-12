# JavaScript Quiz App

A simple dynamic quiz application built using modern **JavaScript (ES6+)** concepts.  
This project demonstrates how to create an interactive quiz using modular JavaScript and DOM manipulation.

---

## Features
- Dynamic quiz questions
- Interactive answer selection
- Automatic score calculation
- Simple and responsive interface
- Modular JavaScript structure

---

## Technologies Used
- HTML5
- CSS3
- JavaScript (ES6+)

### JavaScript Concepts Implemented
- Arrow Functions
- Template Literals
- Destructuring
- ES6 Modules (import/export)
- Promises
- Async/Await
- DOM Manipulation
- Higher Order Functions
- IIFE (Immediately Invoked Function Expression)

---

## Project Structure
```
project-folder
│
├── index.html
├── app.js
└── utils.js
```
<img width="770" height="586" alt="image" src="https://github.com/user-attachments/assets/a3f377cd-06ca-4d14-997b-ce37c20c4282" />

---

## Code

### index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Dynamic Quiz App</title>

<style>

body{
font-family: Arial;
background:#f4f4f4;
text-align:center;
padding:30px;
}

header{
font-size:28px;
margin-bottom:20px;
}

#quizContainer{
background:white;
padding:20px;
width:500px;
margin:auto;
border-radius:10px;
box-shadow:0 0 10px rgba(0,0,0,0.1);
}

.option{
display:block;
margin:10px;
padding:10px;
background:#eee;
border-radius:5px;
cursor:pointer;
}

.option:hover{
background:#ddd;
}

.correct{
background:#8BC34A;
color:white;
}

.wrong{
background:#F44336;
color:white;
}

button{
padding:10px 20px;
margin-top:10px;
border:none;
background:#2196F3;
color:white;
border-radius:5px;
cursor:pointer;
}

button:hover{
background:#0b7dda;
}

footer{
margin-top:20px;
font-size:20px;
}

</style>

</head>
<body>

<header>JavaScript Quiz</header>

<section id="quizContainer">

<h2 id="question"></h2>

<div id="options"></div>

<button id="nextBtn">Next Question</button>

</section>

<footer id="score"></footer>

<script type="module" src="app.js"></script>

</body>
</html>
```

### utils.js
```javascript

export const questions = [

{
question: "Which keyword is used to declare a variable in ES6?",
options: ["var", "let", "define", "int"],
answer: "let"
},

{
question: "Which function converts JSON to object?",
options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
answer: "JSON.parse()"
},

{
question: "Which method is a higher order function?",
options: ["map()", "push()", "pop()", "shift()"],
answer: "map()"
},

{
question: "What does DOM stand for?",
options: [
"Document Object Model",
"Data Object Model",
"Digital Ordinance Model",
"Desktop Oriented Mode"
],
answer: "Document Object Model"
}

];



export const fetchQuestions = () => {

return new Promise((resolve)=>{
setTimeout(()=>{
resolve(questions);
},500);
});

};
```

### app.js
```javascript
import { fetchQuestions } from "./utils.js";

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

let quizData = [];
let currentQuestion = 0;
let score = 0;



const loadQuiz = async () => {

quizData = await fetchQuestions();
showQuestion();

};



const showQuestion = () => {

optionsEl.innerHTML = "";

const {question, options} = quizData[currentQuestion];

questionEl.textContent = question;

options.map(option => {

const div = document.createElement("div");
div.textContent = option;
div.classList.add("option");

div.addEventListener("click", ()=>selectAnswer(div, option));

optionsEl.appendChild(div);

});

};



const selectAnswer = (element, selected) => {

const correct = quizData[currentQuestion].answer;

if(selected === correct){

element.classList.add("correct");
score++;

}
else{

element.classList.add("wrong");

}

};



nextBtn.addEventListener("click", ()=>{

currentQuestion++;

if(currentQuestion < quizData.length){

showQuestion();

}
else{

questionEl.textContent = "Quiz Finished!";
optionsEl.innerHTML = "";
scoreEl.textContent = `Your Score: ${score}/${quizData.length}`;

}

});



(function(){

loadQuiz();

})();
```

---
---


## Learning Outcome
This project demonstrates how modern JavaScript features can be used to build a dynamic and interactive web application.

---

## Author
**Huda Tariq**
