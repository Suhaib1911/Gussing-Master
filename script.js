{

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
 {
      image: "images/football/Luis Figo.jpeg",
      options: ["Luis Figo", "Robert Dinro", "Kaka", "Neymar Jr"],
      correct: "Luis Figo",
    },
    {
    image: "images/football/Antony.jpg",
      options: ["Neres", "Fermino", "Callagher", "Antony"],
      correct: "Antony",
    },
    {
      image: "images/football/azmon.jpg",
        options: ["Mehdi Taremi", "Sardar Azmoun", "Jahanbakhsh", "Behramvand"],
        correct: "Sardar Azmoun",
      },
      {
        image: "images/football/belli.jpg",
          options: ["Bellingham", "Gomez", "Rodri", "Jackson"],
          correct: "Bellingham",
        },
        {
          image: "images/football/dovbyk.jpg",
            options: ["Zenchenko", "Lunnin", "Dovbyk", "Hoijland"],
            correct: "Dovbyk",
          },
          {
            image: "images/football/gavi.jpg",
              options: ["Pedri", "Lamin Yamal", "Dani Olmo", "Gavi"],
              correct: "Gavi",
            },
            {
              image: "images/football/grealish.jpg",
                options: ["Phil Foden", "Jack Grealish", "Robertson", "Watkins"],
                correct: "Jack Grealish",
              },
              {
                image: "images/football/havertz.jpg",
                  options: ["Kai Havertz", "Buyako Saka", "Xhaka", "Julian Brant"],
                  correct: "Kai Havertz",
                },
                {
                  image: "images/football/martinez.jpg",
                    options: ["Onana", "Patriucio", "Pickford", "Martinez"],
                    correct: "Martinez",
                  },
                  {
                    image: "images/football/theo.jpg",
                      options: ["Lucas Hernandez", "Theo Hernandez", "Carabia", "Darmian"],
                      correct: "Theo Hernandez",
                    },  
                      {
                        image: "images/football/dejong.jpg",
                          options: ["Van Debeek", "Wijnaldom", "De Jong", "Van Djik"],
                          correct: "De Jong",
                        },  
                        {
                          image: "images/football/deligt.jpg",
                            options: ["De Ligt", "Dumfirs", "Kimmich", "De Pay"],
                            correct: "De Ligt",
                          }, 
                          {
                            image: "images/football/doku.jpg",
                              options: ["De Ligt", "Dumfirs", "Kimmich", "De Pay"],
                              correct: "De Ligt",
                            }, 
                            {
                              image: "images/football/garnacho.jpg",
                                options: ["De Ligt", "Dumfirs", "Kimmich", "De Pay"],
                                correct: "De Ligt",
                              }, 
                        
      

  ],


  singer: [{
    image: "images/singer/taylor.jpg",
    correct: "Tylor Swift",
    options: ["Adele", "Tylor Swift", "Amel Bent", "Fanny"]
  },
  {
    image: "images/singer/lana.jpg",
    correct: "Lana Del Rey",
    options: ["Lana Del Rey", "Miley Cyrus ", "Elvis Presley", "Amy Winehous"]
  },  {
    image: "images/singer/2pac.jpg",
    correct: "2Pac",
    options: ["2Pac", "50Cent", "21Svage", "24K-Golden"]
  },
  {
    image:"images/singer/ahmetkaya.jpg",
    correct:"Ahmet Kaya",
    options: ["Hivron","Musa Eroglu","Ahmet Kaya","Ali Tach"]
  },
  {
    image:"images/singer/alexander.jpg",
    correct:"Alexander rybak",
    options: ["Jony.me","Stephen Sanchez","Modern Talking","Alexander rybak"]
  },
  {
    image:"images/singer/dlniay.jpg",
    correct:"Dilniya Rezaze",
    options: ["Chopy Fatah","Dilniya Rezaze","Samira Karzan","Leila Fariqi"]
  },
  {
    image:"images/singer/enisa.jpg",
    correct:"Enisa",
    options: ["Enisa","Enca","Dhorta Dora","Nicki Manaj"]
  },
  {
    image:"images/singer/faozia.jpg",
    correct:"Faouzia",
    options: ["Rikia Magha","Manal","Faouzia","Sofia Essaidi"]
  },
  {
    image:"images/singer/lauv.jpg",
    correct:"Lauv",
    options: ["Harry Styles","Douzi","Lauv","Sam Smith"]
  },
  {
    image:"images/singer/nazdar.jpg",
    correct:"Nazdar Cziri",
    options: ["Rojan Ahmed","Vajeen","Jine Atrushi","Nazdar Cziri"]
  },
  {
    image:"images/singer/nurullah.jpg",
    correct:"Nurullah Demeric",
    options: ["Ali Ten","Nurullah Demeric","Shayan Omer","Arziv Abbas"]
  },
  {
    image:"images/singer/olivia.jpg",
    correct:"Olivia Rodrigo",
    options: ["Olivia Rodrigo","Beyonce","Kate Bush","Kate Perry"]
  },
  {
    image:"images/singer/rakhim.jpg",
    correct:"Rakhim",
    options: ["Victor Tsoi","Rakhim","Sergey Lazarev","Seegey Zhukov"]
  },
  {
    image:"images/singer/sherin.jpg",
    correct:"Sherine Abdel Wahab",
    options: ["Nancy Ajram","Sajida Obeyd","Sherine Abdel Wahab","Najwa Karem"]
  },
  {
    image:"images/singer/xece.jpg",
    correct:"Xece",
    options: ["Befrin","Koma Hevi","Xece","Kurdistan"]
  },
  {
    image:"images/singer/bella.jpg",
    correct:"Bella Poarch",
    options: ["Doja Cat","Dashatarann","Ariana Grande","Bella Poarch"]
  },
  {
    image:"images/singer/erdawan.jpg",
    correct:"Erdawan Zaxoy",
    options: ["Ayas Zaxoy","Erdawan Zaxoy","Ciwan Hajo","Taha Tehsin"]
  },
  {
    image:"images/singer/indila.jpg",
    correct:"Indila",
    options: ["Carle Bruni","Indila","Paradis","Dalida"]
  },
  {
    image:"images/singer/arman malik.jpg",
    correct:"Arman Malik",
    options: ["Amit Mishrah","Shankar","Artij Singh","Arman Malik"]
  },
  {
    image:"images/singer/samiyusuf.jpg",
    correct:"Sami Yusuf",
    options: ["Sami Yusuf","Maher Zain","Adnan Sami","Ali Zafar"]
  },
  {
    image:"images/singer/cee.jpg",
    correct:"Central Cee",
    options: ["Eminem","Central Cee","Bizzey","Zymba"]
  },


  ],


  actor: [{
    image: "images/actors/Natalie Dormer .jpeg",
    options: ["Natalie Dormer", "Anne Hathaway", "Natalie Safin", "Saoirse Ronan"],
    correct: "Natalie Dormer"
  },
  {
    image: "images/actors/ana.jpg",
    options: ["Kate Winslet","Shannon Whirry","Ana De Armas","Natasha"],
    correct: "Ana De Armas"
  },
  {
    image: "images/actors/emila.jpg",
    options: ["Sophia Turner","Emila Clarck","Nathalie","Hannah Waddingham"],
    correct: "Emila Clarck"
  },
  {
    image: "images/actors/natasha.jpg",
    options: ["Julia Roberts","Emma Watson","Natasha Romanoff","Akiko Iwase"],
    correct: "Natasha Romanoff"
  },
  {
    image: "images/actors/peaky.jpeg",
    options: ["Cilian Murphy","Brad bitt","Michael Caine","Kit Harington"],
    correct: "Cilian Murphy"
  },
  {
    image: "images/actors/robert.jpg",
    options: ["Robert Downey","Leonardo DiCaprio","Will Smith","Paul Anderson"],
    correct: "Robert Downey"
  },
  

  {
    image: "images/actors/amir.jpg",
options: ["Raj Komar","Amitabah","Amir Khan","Akshay Kumar"],
    correct: "Amir Khan"
  },
  {
    image: "images/actors/Sandra.jpg",
    options: ["Nicola Kidman","Sandra Bullock","Kate Winslet","Charlize Theron"],
    correct: "Sandra Bullock"
  },
  {
    image: "images/actors/megan fox.jpg",
    options: ["Megan Fox","Penelope Cruz","BObbie Phillips","Angel Conwell"],
    correct: "Megan Fox"
  },
  {
    image: "images/actors/disha.jpg",
    options: ["Tara Sutaria","Ananya Panday","Disha Pattani","Huma Qureshi"],
    correct: "Disha Pattani"
  },
  {
    
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  
],

  HistoricalFigures:[{
    image:"images/flags/albert.jpg",
    options: ["Albert Enistein", "Charles Decins", "Marlie Curie", "Isac Naston"],
    correct: "Albert Enistein"
  },
{
  image:" images/flags/marie cure.jpg",
  options: ["Ncola Tesla", "Marlie Curie", "Cleopatre", "Fisagors"],
  correct: "Marlie Curie"
},
{
  image:" images/flags/tesla.jpg",
  options: ["Nicola Tesla", "Marlie Curie", "charles decnis", "Fisagors"],
  correct: "Nicola Tesla"
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},
{
  image:"image/.jpg",
  correct:"",
  options: ["","","",""]
},

],

  anime:[{
    image: "images/anime/itadori.jpeg",
    options: ["Yuji Itadori", "Saitama", "Mikasa Ackerman", "Light Yagami"],
    correct: "Yuji Itadori"
  },
  {
    image: "images/anime/𝙈𝙤𝙣𝙠𝙚𝙮 𝘿_ 𝙇𝙪𝙛𝙛𝙮.jpeg",
    options: ["Ichigo Kurosaki", "Monkey D. Luffy", "Kenshin Himura", "Eren Yeager"],
    correct: "Monkey D. Luffy"
  },
  {
    image: "images/anime/Karma Akabane.jpeg",
    options: ["Otosaka Yuu", "Saitama", "Eren Yeager", "Karma Akabane"],
    correct: "Karma Akabane"
  },
  {
    image: "images/anime/Angelo Lagusa.jpg",
    options: ["Ichigo Kurosaki", "Nero Vanetti", "Angelo Lagusa", "Rin Okumura"],
    correct: "Angelo Lagusa"
  },
  {
    image: "images/anime/Akame.jpg",
    options: ["Nagisa Shiota", "Akame", "Kaede Kayano", "Atsushi Nakajima"],
    correct: "Akame"
  },
  {
    image: "images/anime/Osamu Dazai.jpg",
    options: ["Shouta Aizawa", "Amaimon", "Lubbock", "Osamu Dazai"],
    correct: "Osamu Dazai"
  },
  {
    image: "images/anime/Tsubasa Oozora.jpg",
    options: ["Tsubasa Oozora", "Taro Misaki", "Kojiro Hyuga", "Big Mom"],
    correct: "Tsubasa Oozora"
  },
  {
    image: "images/anime/Joseph Joestar.jpg",
    options: ["Kaido", "Joseph Joestar", "Dio Brando", "Gin Ichimaru"],
    correct: "Joseph Joestar"
  },
  {
    image: "images/anime/Law Trafalgar.jpg",
    options: ["Kakashi", "Shanks", "Law Trafalgar", "Ichigo"],
    correct: "Law Trafalgar"
  },
  {
    image: "images/anime/Sabo.jpg",
    options: ["Shouto Todoroki", "Buggy", "Monkey D. Garp", "Sabo"],
    correct: "Sabo"
  },
  {
    image: "images/anime/Zoro Roronoa.jpg",
    options: ["Zoro Roronoa", "Sanji", "Broly", "Gon Freecss"],
    correct: "Zoro Roronoa"
  },
  {
    image: "images/anime/Rin Okumura.jpg",
    options: ["Jiraiya", "Rin Okumura", "Nice Holystone", "Kotaru Katsura"],
    correct: "Rin Okumura"
  },
  {
    image: "images/anime/Nico Robin.jpg",
    options: ["Kyouka Izumi", "Akiko Yosano", "Nico Robin", "Nami"],
    correct: "Nico Robin"
  },
  {
    image: "images/anime/Chelsea.jpg",
    options: ["Mine", "Kido", "Akame", "Chelsea"],
    correct: "Chelsea"
  },
  {
    image: "images/anime/Mikasa Ackerman.jpg",
    options: ["Nobara Kugisaki", "Mikasa Ackerman", "Hinata Hyuga", "Erza Scarlet"],
    correct: "Mikasa Ackerman"
  },
  {
    image: "images/anime/Erza Scarlet.jpg",
    options: ["Erza Scarlet", "Sasha Braus", "Tsunade", "Temari"],
    correct: "Erza Scarlet"
  },
  {
    image: "images/anime/Nezuko Kamado.jpg",
    options: ["Otosaka Yuu", "Nezuko Kamado", "Eren Yeager", "Karma Akabane"],
    correct: "Nezuko Kamado"
  },
  {
    image: "images/anime/Dio Brando.jpg",
    options: ["Rey Mysterio", "Kakashi", "Dio Brando", "Joseph Joestar"],
    correct: "Dio Brando"
  },
  {
    image: "images/anime/Tomura Shigaraki.jpg",
    options: ["All Might", "One for All", "Rias Gremory", "Tomura Shigaraki"],
    correct: "Tomura Shigaraki"
  },
  {
    image: "images/anime/Roy Mustang.jpg",
    options: ["Roy Mustang", "Edward Elric", "Shouta Aizawa", "Lust"],
    correct: "Roy Mustang"
  },
  {
    image: "images/anime/Kushina Uzumaki.jpg",
    options: ["Mikasa Ackerman", "Kushina Uzumaki", "Hinata Hyuga", "Rin Tohsaka"],
    correct: "Kushina Uzumaki"
  }
  ,
  {
    image: "images/anime/Kurama.jpg",
    options: ["Son Goku", "Shukaku", "Kurama", "Isobu"],
    correct: "Kurama"
  }
  ,
  {
    image: "images/anime/Son Goku.jpg",
    options: ["Son Goku", "Shukaku", "Kurama", "Isobu"],
    correct: "Son Goku"
  }
  ,
  {
    image: "images/anime/Johan Liebert.jpg",
    options: ["Alex Louis Armstrong", "Heinrich Lunge", "Kenzou Tenma", "Johan Liebert"],
    correct: "Johan Liebert"
  }
  ,
  {
    image: "images/anime/Nagisa Shiota.jpg",
    options: ["Nagisa Shiota", "Tsuyu Asui", "Denki Kaminari", "Bulat"],
    correct: "Nagisa Shiota"
  }
  ,
  {
    image: "images/anime/Scar.jpg",
    options: ["All Might", "Scar", "Greed", "Akiko Yosano"],
    correct: "Scar"
  }
  ,
  {
    image: "images/anime/Kohaku.jpg",
    options: ["Kohaku", "Kyouka Izumi", "Rias Gremory", "Saber"],
    correct: "Kohaku"
  }
  ,
  {
    image: "images/anime/Natsu Dragneel.jpg",
    options: ["Kojiro Hyuga", "Natsu Dragneel", "Gray Fullbuster", "Gin"],
    correct: "Natsu Dragneel"
  }
  ,
  {
    image: "images/anime/Ken Kaneki.jpg",
    options: ["Akiko Yosano", "Naruto", "Ken Kaneki", "Natsu Dragneel"],
    correct: "Ken Kaneki"
  }
  ,
  {
    image: "images/anime/Uta.jpg",
    options: ["Uta", "Ken Kaneki", "Yuuga Aoyama", "Tarou Misaki"],
    correct: "Uta"
  }
  ,
  {
    image: "images/anime/Jellal Fernandes.jpg",
    options: ["Shisui Uchiha", "Gajeel Redfox", "Natsu Dragneel", "Jellal Fernandes"],
    correct: "Jellal Fernandes"
  }
  ,
  {
    image: "images/anime/Escanor.jpg",
    options: ["Kenpachi Zaraki", "Eto", "Escanor", "Ban"],
    correct: "Escanor"
  }

],
  vedioGame:[{
    image: "images/videoGame/niko bellic.jpeg",
    options: ["CJ", "Arthur Morgan", "Niko Bellic", "Mario"],
    correct: "Niko Bellic"
  },
  
  {
    image: "images/videoGame/Ellie.jpeg",
    options: ["Riley", "Henry", "Tess", "Ellie Williams"],
    correct: "Ellie Williams"
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
  {
    image:"image/.jpg",
    correct:"",
    options: ["","","",""]
  },
]
  


};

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
  showQuestion(shuffleNext[currentQuestionIndex]);
  timerStart=setInterval(timeCounter,1000)

  if (currentQuestionIndex === 9) {
    clearInterval(timerStart);
    result();  
  } else {
     
    currentQuestionIndex++; 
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
function result(){
  const scoreDisplay=document.getElementById("score");
   if (scoreDisplay) {
     window.location.href="result.html"
    scoreDisplay.textContent = score; 
   
  } 
}}