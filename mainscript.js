    const clicker = document.getElementById("clicker");
    const scoreElement = document.getElementById("score");
    const buildings = [
        { name : "Laptop", cost : 15, scorePerSecond : 0.1, "amount" : 0 },
        { name : "Student", cost : 100, scorePerSecond : 1, "amount" : 0 },
        { name : "Koffieautomaat", cost : 1100, scorePerSecond : 8, "amount" : 0 },
        { name : "SLB'er", cost : 12000, scorePerSecond : 47, "amount" : 0 },
    
    ];



    let score = 1000;
    let scorePerClick = 1;
    let scorePerSecond = 0;



    clicker.addEventListener("click", function() {

        score += scorePerClick;
        scoreElement.innerHTML = Math.floor(score).toFixed(0);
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
        score += scorePerSecond/ 10;
        scoreElement.innerHTML = score;
        if (score <= 1) {
            scoreElement.innerHTML = score.toFixed(1);
        }
        else scoreElement.innerHTML =  Math.floor(score).toFixed(0);
    }, 100);
    clone.removeAttribute('id');
    clone.classList.add('card-template');
    clone.style.display = 'grid';



