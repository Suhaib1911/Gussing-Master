


const questions = {
  football: [
    {
      image: "images/football/Lionel Messi.jpg",
      correct: "Lionel Messi",
      options: ["Lionel Messi", "Ronaldo", "Ronaldinho", "David Silva"],
    },
    {
      image: "images/football/sergio ramos.jpeg",
      correct: "Lionel Messi",
      options: ["Franz Beckenbauer", "Sergio Ramos", "Neymar Jr", "David Silva"],
    },
  ],

singer:[{
  image:"images/singer/tylor.jpeg",
  correct:"Tylor Swift",
  options:["50Cent","Tylor Swift","balck Pink","Sana Barznji"]
}],
actor:[{
  image:"images/actors/Natalie Dormer .jpeg",
  options:["Natalie Dormer","Anne Hathaway","Natalie Safin","Saoirse Ronan"],
  correct:""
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

let currentQuestionIndex = 0;
let score = 0;
let currentCategory = null;

function startQuiz(category) {
  currentCategory = category;
  currentQuestionIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {

let questionImage=document.getElementById("image");
let answers=document.querySelectorAll(".button");   
let currentQuestion=questions[currentCategory][currentQuestionIndex];

if (currentQuestion && questionImage) {
  
questionImage.src=currentQuestion.image;
  answers.forEach((btn,index)=>{

btn.textContent=currentQuestion.options[index];
  })
}
 
}



