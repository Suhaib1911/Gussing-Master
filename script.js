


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

document.addEventListener("DOMContentLoaded",()=>{
  const startButtons = document.querySelectorAll(".start-btn");
startButtons.forEach(button =>{
  button.addEventListener("click",function(){
    const category=this.getAttribute('data-category');
    window.location.href=`Questions.html?type=${category}`;
  });
});

});

document.addEventListener("DOMContentLoaded",()=>{
const url=new URLSearchParams(window.location.search);
 const myparm=  url.get('type');
  console.log(questions[myparm])
})



const questionImage = document.getElementById("image");
const answerOptions = document.querySelectorAll(".answer-btn");

let currentQuestionIndex = 0;
let score = 0;
let currentCategory=0;

let urlparam= new URLSearchParams(window.location.href);
let myparam = urlparam.get('type');




function startQuiz(category) {

 currentCategory=category;
  currentQuestionIndex = 0;
  score = 0;



}

function showQuestion() {
  const currentQuestion = questions[currentCategory];
  questionImage[currentCategory].src = currentQuestion.image;

  // Assuming you have answer buttons with class "answer-btn"
  answerOptions.forEach((btn, index) => {
    btn.textContent = currentQuestion.options[index];
  });
}
