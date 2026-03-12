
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