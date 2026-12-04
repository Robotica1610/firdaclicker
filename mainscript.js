 const clicker = document.getElementById("clicker");
const scoreElement = document.getElementById("score");

let score = 0;

clicker.addEventListener("click", function() {

    score += 1;
    scoreElement.innerHTML = score;
})