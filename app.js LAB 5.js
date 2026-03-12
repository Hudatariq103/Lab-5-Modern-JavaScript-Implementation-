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