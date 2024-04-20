
import questions from "./questions.js";




document.addEventListener("DOMContentLoaded", () => {
  const startButtons = document.querySelectorAll(".start-btn");
  startButtons.forEach(button => {
    button.addEventListener("click", function () {
      const category = this.getAttribute('data-category');
      if(category === "singer" || category ==="football"||category ==="HistoricalFigures"){
      window.location.href = `RedQuestions.html?type=${category}`;
    } else{
     window.location.href = `BlueQuestions.html?type=${category}`; 
      }
    });
      if (window.location.pathname.includes("result.html")) {
    result();
  }
  });

  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get('type');
  if (category) {
    startQuiz(category);
  }
});


const imageContainer = document.getElementById('images');
const answerContainer = document.getElementById('answer-btn');
const timeContainer=document.getElementById("timer");

let time=10;
let timerStart;
let userSelect=false;

let score = 0;
let currentCategory = null;
let shuffleQuestions, currentQuestionIndex ,shuffleNext;

function startQuiz(category) {

 currentCategory = category;
  currentQuestionIndex = 0;
  score = 0;
  shuffleQuestions = questions[category].sort(() => Math.random() - .5);
  timerStart=setInterval(timeCounter,1000)
  nextQuestion();
}

function nextQuestion() {  
 time=10;
 clearInterval(timerStart);
  userSelect=false;
  shuffleNext=shuffleQuestions;
  timerStart=setInterval(timeCounter,1000)

  if (currentQuestionIndex === 2) {
    clearInterval(timerStart);
    console.log("Reached redirection point, score: ", score);
window.location.href =  "result.html?score=" + score;
console.log("Redirection should have happened");
  
  } else {
     
    // currentQuestionIndex++; 
    showQuestion(shuffleNext[currentQuestionIndex]);
  } 
 
}

function showQuestion(question) {
  resetState();

  imageContainer.src = question.image;


  answerContainer.innerHTML = ''; 
  question.options.forEach(option => {
    const button = document.createElement('button');
    button.innerText = option;
    button.classList.add('button');


    if (option == question.correct) {
    button.dataset.correct = true; 
    
    }
    button.addEventListener('click', selectAnswer);
    answerContainer.appendChild(button);
  });
}

function resetState() {
  while (answerContainer.firstChild) {
    answerContainer.removeChild(answerContainer.firstChild);

  }

}

function selectAnswer(e) {

  userSelect=true;
  const selectButton = e.target;
  const correct = selectButton.dataset.correct ;
 selectButton.classList.add('selected-border');
  setStutus(document.body, correct);

  const allButtons=document.querySelectorAll('button');

allButtons.forEach(button=>{
  button.disabled=true;
  button.style.pointerEvents='none';
});

    Array.from(answerContainer.children).forEach(button => {
      setStutus(button, button.dataset.correct)
    })

    if(correct ){
score++;
currentQuestionIndex++;
if (currentQuestionIndex>=10) {
  clearInterval(timerStart)}
  else{
 setTimeout(()=>{
 nextQuestion(); },1500)
console.log(score)
 }

 }
else{
  currentQuestionIndex++;
   setTimeout(()=>{
 nextQuestion(); },1500)
}

}
function setStutus(element, correct) {
 clearStutus(element)
  if (correct) {
    element.classList.add('correct')
  }
  else {
    element.classList.add('wrong');
  }
}
function clearStutus(element) {
  element.classList.remove('correct');
  element.classList.remove('wrong');
} 
function timeCounter(){
time--;

timeContainer.innerHTML=time; 

if (time <= 0 && !userSelect) {

  selectAnsweTimeOut();
}
}
function selectAnsweTimeOut(){
  clearInterval(timerStart);
  setTimeout(() => {
    currentQuestionIndex++;
    nextQuestion();
    
  },0 );
  

}
function result() {
  clearInterval(timerStart); // Stop the timer just in case
  const urlParams = new URLSearchParams(window.location.search); 
  const score = urlParams.get('score');

  console.log("Score from URL:", score); 

  const scoreDisplay = document.getElementById("scoreDisplay");
  if (scoreDisplay && score) { 
    scoreDisplay.textContent = "Your Score: " + score;
  }

  // Change rectangle color and border based on category
  const category = urlParams.get('type');
  const resultRectangle = document.getElementById('rectangle');
  if (resultRectangle) {
    console.log(category)
    resultRectangle.classList.add(category); // Add the category class to the rectangle if it exists
  }
}

result(); // Call the result function after defining it

 
  
