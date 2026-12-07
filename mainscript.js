const clicker = document.getElementById("clicker");
const scoreElement = document.getElementById("score");
const buildings = [
    { name : "Laptop", cost : 15, scorePerSecond : 0.1, "amount" : 0 },
    { name : "Student", cost : 100, scorePerSecond : 1, "amount" : 0 },
    { name : "Koffieautomaat", cost : 1100, scorePerSecond : 8, "amount" : 0 },
    { name : "SLB'er", cost : 12000, scorePerSecond : 47, "amount" : 0 },
   
];



let score = 0;
let scorePerClick = 1;
let scorePerSecond = 2;



clicker.addEventListener("click", function() {

    score += scorePerClick;
    scoreElement.innerHTML = Math.floor(score).toFixed(0);
})

setInterval(function() {
    score += scorePerSecond/ 10;
    scoreElement.innerHTML = score;
    if (score <= 1) {
        scoreElement.innerHTML = score.toFixed(1);
    }
    else scoreElement.innerHTML =  Math.floor(score).toFixed(0);
}, 100);



