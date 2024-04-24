import questions from "./questions.js";

document.addEventListener("DOMContentLoaded", () => {
    const startButtons = document.querySelectorAll(".start-btn");
    startButtons.forEach(button => {
        button.addEventListener("click", function () {
            const category = this.getAttribute('data-category');
            if (category === "singer" || category === "football" || category === "HistoricalFigures") {
                window.location.href = `RedQuestions.html?type=${category}`;
            } else {
                window.location.href = `BlueQuestions.html?type=${category}`;
            }
        });
    });

    // Check if the current page is result.html
    if (window.location.pathname.includes("result.html")) {
        result();
    }

    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('type');
    if (category) {
        startQuiz(category);
    }
});

const imageContainer = document.getElementById('images');
const answerContainer = document.getElementById('answer-btn');
const timeContainer = document.getElementById("timer");

let time = 10;
let timerStart;
let userSelect = false;

let score = 0;
let currentCategory = null;
let shuffleQuestions, currentQuestionIndex, shuffleNext;

function startQuiz(category) {
    currentCategory = category;
    currentQuestionIndex = 0;
    score = 0;
    shuffleQuestions = questions[category].sort(() => Math.random() - .5);
    timerStart = setInterval(timeCounter, 1000)
    nextQuestion();
}

function nextQuestion() {
    time = 10;
    clearInterval(timerStart);
    userSelect = false;
    shuffleNext = shuffleQuestions;
    timerStart = setInterval(timeCounter, 1000)
    console.log('Q:', currentQuestionIndex)

    if (currentQuestionIndex === 10) {
        clearInterval(timerStart);
        window.location.href = "result.html?score=" + score + "&category=" + currentCategory;
    } else {
        showQuestion(shuffleNext[currentQuestionIndex]);
    }
}

function showQuestion(question) {
    resetState();

    imageContainer.src = question.image;

    const shuffledOptions = shuffleArray(question.options);

    answerContainer.innerHTML = '';
    shuffledOptions.forEach(option => {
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

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function resetState() {
    while (answerContainer.firstChild) {
        answerContainer.removeChild(answerContainer.firstChild);
    }
}

function selectAnswer(e) {
    userSelect = true;
    const selectButton = e.target;
    const correct = selectButton.dataset.correct;
    selectButton.classList.add('selected-border');
    setStutus(document.body, correct);

    const allButtons = document.querySelectorAll('button');

    allButtons.forEach(button => {
        button.disabled = true;
        button.style.pointerEvents = 'none';
    });

    Array.from(answerContainer.children).forEach(button => {
        setStutus(button, button.dataset.correct)
    })

    if (correct) {
        score++;
        currentQuestionIndex++;


        setTimeout(() => {
            nextQuestion();
        }, 1500)
        console.log(score)

    } else {
        currentQuestionIndex++;
        setTimeout(() => {
            nextQuestion();
        }, 1500)
    }
}

function setStutus(element, correct) {
    clearStutus(element)
    if (correct) {
        element.classList.add('correct')
    } else {
        element.classList.add('wrong');
    }
}

function clearStutus(element) {
    element.classList.remove('correct');
    element.classList.remove('wrong');
}

function timeCounter() {
    time--;

    timeContainer.innerHTML = time;

    if (time <= 0 && !userSelect) {
        selectAnsweTimeOut();
    }
}

function selectAnsweTimeOut() {
    clearInterval(timerStart);
    setTimeout(() => {
        currentQuestionIndex++;
        nextQuestion();
    }, 0);
}

function result() {
    clearInterval(timerStart);

    const urlParams = new URLSearchParams(window.location.search);
    const score = urlParams.get('score');
    const category = urlParams.get('category');

    const scoreDisplay = document.getElementById("scoreDisplay");
    if (scoreDisplay && score) {
        scoreDisplay.textContent = score;
    }

    document.addEventListener('DOMContentLoaded', () => {
        const resultRectangle = document.querySelector('.rectangle');
        const againBtn = document.querySelector('.playAgain');
        if (resultRectangle) {
            resultRectangle.classList.add(category);
            againBtn.classList.add(category);
        }
    });

    let message = "";
    if (score === 10) {
        message = "AYYY! A perfect score! That’s like the best!";
    } else if (score == 9) {
        message = "Absolutely Amazing and Brilliant!";
    } else if (score == 8) {
        message = " That’s absolutely awesome dude. You did well guessing!";
    } 
    else if (score == 7) {
      message = "Now we’re talking. You did pretty darn good!";
    } else if (score == 6) {
      message = "You’re getting the hang of it! You can do better";
    } else if (score == 5 ) {
      message = "It’s actually not bad!";
    } else if (score == 4 ) {
      message = "Could be better, could be worse.";
    } else if (score == 3 ) {
      message = "You did good (I’m lying).";
    }
    else if (score == 2) {
        message = " Meh, that’s like only two. Moving on!";
    }
    else if ( score == 1) {
      message = "One or zero doesn’t make difference. Better Luck next time!";
    } else {
        message = "You are totally hopeless :/";
    }

    const messageDisplay = document.getElementById("messageDisplay");
    if (messageDisplay) {
        messageDisplay.textContent = message;
    }

    const playAgainBtn = document.getElementById('playAgain');

    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', function () {
            window.location.href = `home.html`;
        });
    }
}

result();