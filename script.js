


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


  singer: [{
    image: "images/singer/tylor.jpeg",
    correct: "Tylor Swift",
    options: ["50Cent", "Tylor Swift", "balck Pink", "Sana Barznji"]
  },
  {
    image: "images/singer/lana del rey.jpeg",
    correct: "Lana Del Rey",
    options: ["Lana Del Rey", "Tylor Swift", "Elvis Presley", "Amy Winehous"]
  },
  ],


  actor: [{
    image: "images/actors/Natalie Dormer .jpeg",
    options: ["Natalie Dormer", "Anne Hathaway", "Natalie Safin", "Saoirse Ronan"],
    correct: "Natalie Dormer"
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





const imageContainer = document.getElementById('images');
const answerContainer = document.getElementById('answer-btn');
const nextButton = document.getElementById('next-btn');

let score = 0;
let currentCategory = null;




let shuffleQuestions, currentQuestionIndex;

function startQuiz(category) {

  currentCategory = category;
  currentQuestionIndex = 0;
  score = 0;
  shuffleQuestions = questions[category].sort(() => Math.random() - .5);
  nextQuestion();
}

function nextQuestion() {
  showQuestion(shuffleQuestions[currentQuestionIndex]);
}

function showQuestion(question) {
  resetState();

  imageContainer.src = question.image;

  answerContainer.innerHTML = ''; // Clear previous answers
  question.options.forEach(option => {
    const button = document.createElement('button');
    button.innerText = option;
    button.classList.add('button');


    if (option.correct) {
    button.dataset.correct = option.correct; 
    button.classList.add('correct-ans');
    
    }
    button.addEventListener('click', selectAnswer);
    answerContainer.appendChild(button);
  });

}

function resetState() {
  nextButton.classList.add('hide');
  while (answerContainer.firstChild) {
    answerContainer.removeChild(answerContainer.firstChild);

  }

}

function selectAnswer(e) {

  const selectButton = e.target;
  const correct = selectButton.dataset.correct ;

  setStutus(document.body, correct)

  Array.from(answerContainer.children).forEach(button => {
    setStutus(button, button.dataset.correct)
  })
nextButton.classList.remove('hide')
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