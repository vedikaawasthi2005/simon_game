let userseq=[];
let gameseq=[];
let h2=document.querySelector("h2");
let started=false;
let level=0;
let btns=["red", "yellow","green","pink"]

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;
    }
    levelup();

});
function gameflash(bt){
    bt.classList.add("flash");
    setTimeout(function(){
        bt.classList.remove("flash")},250);
    };
    function userflash(bt){
    bt.classList.add("userflash");
    setTimeout(function(){
        bt.classList.remove("userflash")},250);
    };
function levelup(){
    userseq=[];
    level ++;
    h2.innerText= `Level ${level}`;
    let randind=Math.floor(Math.random()*4);
    let randcolor=btns[randind];
    let randbtn=document.querySelector(`.${randcolor}`)
    gameseq.push(randcolor);
    console.log(gameseq);
    gameflash(randbtn);
};


function checkans(ind){
  
    if(gameseq[ind]==userseq[ind]){
        if(gameseq.length==userseq.length){
          setTimeout(levelup,1000)
        }
    }
    else{
        h2.innerHTML=`Game over! <br><i>YOUR SCORE WAS ${level}</i> .<br>Press any key to restart`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){ 
            document.querySelector("body").style.backgroundColor="black";

        },100)
        reset();
    }
}


function btnpress(){
    let btn=this;

    userflash(btn);
    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);

    checkans(userseq.length-1);
};
let allbtns=document.querySelectorAll(".colour")
for( bt of allbtns){
    bt.addEventListener("click",btnpress)
}
function reset(){
    started=false;
    userseq=[];
    gameseq=[];
    level=0;
}


