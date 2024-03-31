


const questions = {
  football: [
    {
      image: "images/football/Lionel Messi.jpg",
      correct: "Lionel Messi",
      options: ["Lionel Messi", "Ronaldo", "Ronaldinho", "David Silva"],
    },
    {
      image: "images/football/sergio ramos.jpeg",
      options: ["Franz Beckenbauer", "Sergio Ramos", "Neymar Jr", "David Silva"],
          correct: "Sergio Ramos",
    },
  ],


singer:[{
  image:"images/singer/tylor.jpeg",
  correct:"Tylor Swift",
  options:["50Cent","Tylor Swift","balck Pink","Sana Barznji"]
}, 
{
  image:"images/singer/lana del rey.jpeg",
  correct:"Lana Del Rey",
  options:["Lana Del Rey","Tylor Swift","Elvis Presley","Amy Winehous"]
},
],


actor:[{
  image:"images/actors/Natalie Dormer .jpeg",
  options:["Natalie Dormer","Anne Hathaway","Natalie Safin","Saoirse Ronan"],
  correct:"Natalie Dormer"
}]

};

document.addEventListener("DOMContentLoaded", () => {
  const startButtons = document.querySelectorAll(".start-btn");
  startButtons.forEach(button => {
    button.addEventListener("click", function () {
      const category = this.getAttribute('data-category');
      window.location.href = `Questions.html?type=${category}`;
    });
  });

  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get('type');
  if (category) {
    startQuiz(category);
  }
});





const imageContainer=document.getElementById('image-rec');
const answerContainer=document.getElementById('answer-btn');

let currentQuestionIndex = 0;
let score = 0;
let currentCategory = null;
const nextButton =document.getElementById(".next-btn");




let shuffleQuestions;

function startQuiz(category) {

  currentCategory = category;
  currentQuestionIndex = 0;
  score = 0;
   shuffleQuestions=questions[category].sort(()=> Math.random() - .5)
  nextQuestions();
}

<<<<<<< HEAD



function nextQuestions(){
showQuestion(shuffleQuestions[currentCategory])
}
function showQuestion(question) {
  
  imageContainer.src=questions.image;

 answerContainer.innerHTML = ''; // Clear previous answers
  question.options.forEach(option => {
    const button = document.createElement('button');
    button.innerText = option;
    button.classList.add('btn');
    button.addEventListener('click', selectAnswer);
    answerContainer.appendChild(button); });

}

=======
function showQuestion() {
  let questionImage = document.getElementById("image");
  let answerContainer = document.getElementById("answers"); // Assuming this is your container's ID
  answerContainer.innerHTML = ''; 
  
  let currentQuestion = questions[currentCategory][currentQuestionIndex];
  if (currentQuestion && questionImage) {
    questionImage.src = currentQuestion.image;

    currentQuestion.options.forEach(option => {
      const button = document.createElement("button");
      button.innerText = option;
      button.classList.add("button");
      button.addEventListener('click', () => handleAnswer(option, button));
      answerContainer.appendChild(button);
    });
  }
}


function handleAnswer(selectedOption,selectBtn) {
  const answerOption= document.querySelectorAll(".answer-btn");
  answerOption.forEach(btn=>{
    btn.disabled=true;
  })
if (selectedOption === questions[currentCategory][currentQuestionIndex].correct) {

    score++; 
    currentQuestionIndex++;

    if (currentQuestionIndex < questions[currentCategory].length) {
      showQuestion();
    } else {
        window.location.href="Home.html";
    }
  } 
else{

 selectBtn.style.backgroundColor="red";
 resetAnswerButtons(answerOption);
}
}



function resetAnswerButtons(buttons) {
  buttons.forEach(btn => {
    btn.disabled = false; 
    btn.style.backgroundColor = ""; 
  });
}
>>>>>>> 0c154965d1cb50649227a877dca2b60a60dd673c
