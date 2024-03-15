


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
    console.log(questions[currentCategory][currentQuestionIndex].correct);
   console.log( questions[currentCategory].length);
questionImage.src=currentQuestion.image;
  answers.forEach((btn,index)=>{
btn.textContent=currentQuestion.options[index];
    btn.addEventListener('click',()=> {handleAnswer(currentQuestion.options[index],btn);{
    }
    })

  })
}
 
}
function handleAnswer(selectedOption,selectBtn) {

  const answerOption=document.querySelectorAll(".answer-btn")
answerOption.forEach( btn =>{ 
 btn.disabled=true;})


if (selectedOption === questions[currentCategory][currentQuestionIndex].correct) {
    score++;
     currentQuestionIndex++; 
    selectBtn.style.backgroundColor="green";
    if (currentQuestionIndex < questions[currentCategory].length) {
      showQuestion();
    } else {
        // alert(`Quiz finished! Your score: ${score}`)
        window.location.href="Home.html";
    }
  } 
else{

 selectBtn.style.backgroundColor="red";
}
answerOption.forEach( btn =>{ 
 btn.disabled=false;
asdd
})

}