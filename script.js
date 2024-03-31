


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
  // Handle category selection buttons
  const startButtons = document.querySelectorAll(".start-btn");
  startButtons.forEach(button => {
    button.addEventListener("click", function () {
      const category = this.getAttribute('data-category');
      window.location.href = `Questions.html?type=${category}`;
    });
  });

  // Parse URL parameters to determine the category and start the quiz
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



let shuffleQuestions;

function startQuiz(category) {
  currentCategory = category;
  currentQuestionIndex = 0;
  score = 0;
   shuffleQuestions=questions[category].sort(()=> Math.random() - .5)
  nextQuestions();
}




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

