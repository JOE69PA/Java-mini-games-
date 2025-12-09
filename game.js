
let userscore = 0;
let comscore= 0;

const choices = document.querySelectorAll(".choice");
const mes = document.querySelector("#mes");
const userscoree = document.querySelector("#user");
const comscoree = document.querySelector("#computer");

const gencompchoicee = () => {
    const options = ["Rock","Paper","Scissor"];
    const randomex = Math.floor(Math.random() * 3);
    return options[randomex]; 
};

const draw = () => {
    mes.innerText = "Match draw, Play again";
    mes.style.backgroundColor = "black";
}

const showwinner = (userwin, userchoice, comchoice) => {
    if(userwin){
        userscore++;
        userscoree.innerText = userscore;
        mes.innerText = `You Won! Your ${userchoice} beats the ${comchoice}`;
        mes.style.backgroundColor = "green";
    }else {
        comscore++;
        comscoree.innerText = comscore;
        mes.innerText =  `You Lose! ${comchoice} beats Your ${userchoice}`;
        mes.style.backgroundColor = "red";
    }
}

const playgames = (userchoice) => {

    const comchoice = gencompchoicee();

    if(userchoice === comchoice){
        draw();
    }else{
        let userwin = true;
        if (userchoice === "Rock") {
            userwin = comchoice === "Paper" ? false : true;

        }else if (userchoice === "Paper"){
            userwin = comchoice === "Scissor" ? false : true;
            
        }else {
            userwin = comchoice === "Rock" ? false : true;
        }
        showwinner(userwin, userchoice, comchoice);
    }
};

choices.forEach((choice) =>{
    choice.addEventListener("click", () =>{
        const userchoice = choice.getAttribute("id");
        playgames(userchoice);
    });
});