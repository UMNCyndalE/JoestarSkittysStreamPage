const navBar = document.getElementsByClassName("collapsible");
let i;

for (i = 0; i < navBar.length; i++) {
    navBar[i].addEventListener("click", function() {
        this.classList.toggle("active");
        let content = this.nextElementSibling;
        if (content.style.display === "block") {
            content.style.display ="none";
        }
        else {
            content.style.display = "block";
            content.style.position = "absolute";
        }
    })};

    const modeRadios = document.querySelectorAll('input[name="mode"]');
    modeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.remove('skittymode', 'darkmode', 'lightmode');
                document.body.classList.add(this.value);
                localStorage.setItem('mode', this.value);
            }
        });
    });
    document.addEventListener('DOMContentLoaded',() => {
        const retainMode = localStorage.getItem('mode');
        if (retainMode) {
            document.body.classList.remove('skittymode', 'darkmode', 'lightmode');
            document.body.classList.add(retainMode);
            const selectedRadio = document.querySelector(`input[name="mode"][value="${retainMode}"]`);
             if (selectedRadio) selectedRadio.checked = true;

        }
    });

    const nextTrick = document.getElementById("nexttrick");
    const trickGif = document.getElementById("trickgif");
    const trickText = document.getElementById("trick");

if (nextTrick && trickGif && trickText) {
    const images = [
        "novalaydown.gif", "novaspin.gif","novashake.gif", "novarollover.gif"
    ];
    const trickIdentifier = [
        "Lay Down", "Spin", "Shake", "Rollover"
    ];
    const trickText = document.getElementById("trick");
    let index = 0;
    const trickGif = document.getElementById("trickgif");
    const nextTrick = document.getElementById("nexttrick");
    nextTrick.addEventListener("click", function() {
        index = (index + 1) % images.length;
        trickGif.src = images[index];
        trickText.textContent = trickIdentifier[index];
    });
}

    function  displayFortune() {
    const novaTextbox = document.getElementById("novatextbox");
    if (!novaTextbox) return;
    const randNum = Array.from({length: 5}, () => Math.floor(Math.random() * 100));
    const luckyNumbers = document.getElementById("luckynumbers");

   if (randNum[0] <= 20) {
    fortune ="Luck is not on your side today.";
   }
   else if (randNum[0] <= 40 && randNum[0] > 20) {
    fortune ="Fortune comes your way.";
   }
    else if (randNum[0] <= 60 && randNum[0] > 40) {
    fortune ="Unexpected money is coming your way.";
   }
    else if (randNum[0] <= 80 && randNum[0] > 60) {
    fortune ="Opportunity will knock soon.";
   }
    else {
    fortune = "The stars are in your favor.";
   }
   novaTextbox.textContent= `${fortune}  Your lucky numbers are... ${randNum.join(", ")}`;
   };
   
  const quizQuestions = [
  "What are my favorite colors?",
  "What time do I stream on Sundays?",
  "What is Super Nova's favorite toy?",
  "When is Super Nova's birthday?"
];

const quizOptions = [
  ["Blue and Red", "Black and White", "Purple and Green", "Pink and Yellow"],
  ["6pm-8pm", "7pm-9pm", "11am-1pm", "No stream scheduled"],
  ["Beggin strips", "NASA Rocket Toy", "Alien Spaceship Puzzle Toy", "Laser Pointer"],
  ["March 8th 2025", "May 8th 2025", "April 18th 2024", "March 23rd 2025"]
];


const quizAnswers = [2, 3, 1, 0];

let currentQuestion = 0;
let score = 0;
i = 0;

const questionBox = document.getElementById('quizQuestion');

const buttons = [
  document.getElementById('answeronebutton'),
  document.getElementById('answertwobutton'),
  document.getElementById('answerthreebutton'),
  document.getElementById('answerfourbutton'),
];

function loadQuestion() {
  questionBox.textContent = quizQuestions[currentQuestion];

  buttons.forEach((btn, i) => {
    btn.textContent = quizOptions[currentQuestion][i];
    btn.onclick = () => checkAnswer(i);
  });
}
  
function checkAnswer(selectedAnswer) {
  if (selectedAnswer === quizAnswers[currentQuestion]) {
    score = score + 1;
    alert("Correct!");
  } else {
    alert("Incorrect");
  }
  currentQuestion = currentQuestion + 1;
  if (currentQuestion < quizQuestions.length) {
    loadQuestion();  } 
  else {
    showScore();
  }
}

function showScore() {
  questionBox.textContent = `Quiz completed! Score: ${score}/${quizQuestions.length}`;
  buttons.forEach(btn => {
    btn.style.display = "none";
  });
}

loadQuestion();
 
   
   


   
   
   
   



