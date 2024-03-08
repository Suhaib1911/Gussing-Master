function goPage(){
  window.location.href="Questions.html";
}


const questions = {
  football: [
    {
      image: "images/football/Lionel Messi.jpg",
      correct: "Lionel Messi",
      options: ["Lionel Messi", "Ronaldo", "Ronaldinho", "David Silva"],
    },
    {
      image: "images/football/Lionel Messi.jpg",
      correct: "Lionel Messi",
      options: ["Lionel Messi", "Ronaldo", "Ronaldinho", "David Silva"],
    },
  ],

singer:[{
  image:"images/singer/tylor.jpeg",
  correct:"Tylor Swift",
  options:["50Cent","Tylor Swift","balck Pink","Sana Barznji"]
}]

};
const startButtons = document.querySelectorAll(".start-btn");
startButtons.forEach(button => button.addEventListener("click", startQuiz));

const questionImage = document.getElementById("image");
const answerOptions = document.querySelectorAll(".answer-btn");

let currentQuestionIndex = 0;
let score = 0;
let urlparam= new URLSearchParams(window.location.href);
let myparam = urlparam.get('type');
console.log(questions[myparam])

function startQuiz(catagory) {


  console.log(questions[catagory]);
  currentQuestionIndex = 0;
  score = 0;


 showQuestion(catagory);
}

function showQuestion(catagory) {
  const currentQuestion = questions[currentCatagory];
  questionImage.src = currentQuestion.image;

  // Assuming you have answer buttons with class "answer-btn"
  answerOptions.forEach((btn, index) => {
    btn.textContent = currentQuestion.options[index];
  });
}
