    const clicker = document.getElementById("clicker");
    const scoreElement = document.getElementById("score");
   const buildings = [
    { name : "Laptop", cost : 15, scorePerSecond : 0.1, amount : 0 },
    { name : "Student", cost : 100, scorePerSecond : 1, amount : 0 },
    { name : "Koffieautomaat", cost : 1100, scorePerSecond : 8, amount : 0 },
    { name : "SLB'er", cost : 12000, scorePerSecond : 47, amount : 0 },
    { name : "FIKA-punt", cost : 130000, scorePerSecond : 260, amount : 0 },
    { name : "Digibord", cost : 1.4e6, scorePerSecond : 1400, amount : 0 },
    { name : "Lokaal", cost : 2e7, scorePerSecond : 7800, amount : 0 },
    { name : "Schoolplein", cost : 3.3e8, scorePerSecond : 44000, amount : 0 },
    {name : "Schoolgebouw", cost : 5.1e9, scorePerSecond : 260000, amount : 0 },
];

const suffixes = ["Million", "Billion", "Trillion", "Quadrillion", "Quintillion", "Sextillion", "Septillion", "Octillion", "Nonillion", "Decillion"];


    let score = 0;
    let scorePerClick = 1;
    let scorePerSecond = 0;




    clicker.addEventListener("click", function() {

        score += scorePerClick;
        scoreElement.innerHTML = Math.floor(score).toFixed(0);
    })

    const container = document.getElementById('buildings-container');

    buildings.forEach((item, index) => {
    const clone = document.getElementById('card-template').cloneNode(true);

        clone.removeAttribute('id');
        clone.classList.add('card-template');

      if (index === 0) {
    clone.style.display = 'flex';
} else {
    clone.style.display = 'none';
}

    clone.querySelector('.item-name').textContent = item.name;
    clone.querySelector('.item-cost').textContent = `€${item.cost}`;
    clone.querySelector('.item-score').textContent = item.scorePerSecond;

    item.element = clone;
  

        container.appendChild(clone);

        const buyButton = clone.querySelector('.buy-button');

         buyButton.addEventListener('click', function() {
        if (score >= item.cost) {
            score -= item.cost;
            item.amount++;
            scorePerSecond += item.scorePerSecond;
            item.cost = Math.floor(item.cost * 1.15);
            clone.querySelector('.item-cost').textContent = `€${item.cost}`;
            clone.querySelector('.item-score').textContent = item.scorePerSecond;
        }
    });



    });

   setInterval(function() {
    score += scorePerSecond / 10;

    buildings.forEach((building) => {
        if (score >= building.cost / 2) {
            building.element.style.display = 'flex';
        }
    });

    if (score <= 10) {
        scoreElement.innerHTML = score.toFixed(1);
    }
    else scoreElement.innerHTML = Math.floor(score).toFixed(0);
}, 100);



