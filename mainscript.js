const clicker = document.getElementById("clicker");
const scoreElement = document.getElementById("score");
const buildings = [
    { name : "Laptop", cost : 15, scorePerSecond : 0.1 },
    { name : "Student", cost : 100, scorePerSecond : 1 },
    { name : "Koffieautomaat", cost : 1100, scorePerSecond : 8 },
    { name : "SLB'er", cost : 12000, scorePerSecond : 47 },

];

let score = 0;
let scorePerClick = 1;
let scorePerSecond = 0;



clicker.addEventListener("click", function() {

    score += scorePerClick;
    scoreElement.innerHTML = score;
})


const container = document.getElementById('buildings-container');

buildings.forEach((item) => {
  const clone = document.getElementById('card-template').cloneNode(true);

    clone.removeAttribute('id');
    clone.classList.add('card-template');
    clone.style.display = 'flex';

    clone.querySelector('.item-name').textContent = item.name;
    clone.querySelector('.item-cost').textContent = `€${item.cost}`;
    clone.querySelector('.item-score').textContent = item.scorePerSecond;
  

    container.appendChild(clone);
});

