let gameSeq = [];
let userSeq = [];
let btns =["pink","blue","orange","yellowgreen"];

let started = false;
let level =0;
let h3 = document.querySelector("h3");
let highscore = document.querySelector("#highscore");
document.addEventListener("keypress",function(){
    if(started == false){
    console.log("game started");
    started= true;
    levelUp();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userbtn");
    setTimeout(function(){
        btn.classList.remove("userbtn");
    },250);
}

function levelUp(){
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;
   let randIdx=Math.floor(Math.random()*4);
   let randColor = btns[randIdx];
   let randbtn = document.querySelector(`.${randColor}`);
     gameSeq.push(randColor);
     console.log(gameSeq);
    btnFlash(randbtn);
}
let highestscore = Number(localStorage.getItem("highestscore")) || 0;
highscore.innerText =`Highest Score: ${highestscore}`;

function checkAns(idx) {

    if (userSeq[idx] === gameSeq[idx]) {

        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }

    } else {

        if (level > highestscore) {
            highestscore = level;
            localStorage.setItem("highestscore", highestscore);
            highscore.innerText = `Highest Score: ${highestscore}`;
        }

        h3.innerHTML = `Game Over! Your score was <b>${level}</b>
         
        <br>Press any key to start`;

        document.querySelector("body").style.backgroundColor = "red";

        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 200);

        reset();
    }
}

function btnPress (){
    //console.log(this);
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    // console.log(userColor);
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
let allBtns = document.querySelectorAll(".same");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}
