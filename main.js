function rollTheDice(){
    var dice1 = Math.floor(Math.random() * 6) + 1;
    var dice2 = Math.floor(Math.random() * 6) + 1;

    // Use querySelectorAll to get a NodeList which supports .forEach()
    const diceElements = document.querySelectorAll('.dices');
    const skipAnimation = document.getElementById('skipAnimation').checked;

    if (!skipAnimation) {

        diceElements.forEach((element, index) => {
            // Reference the element directly
            element.style.transform = 'rotate(360deg)';
            
            setTimeout(() => {
                // Use index to distinguish between the two dice values if needed
                const result = index === 0 ? dice1 : dice2;
                element.src = `./images/dice${result}.png`;
                element.style.transform = 'none';
            }, 800);
        });

        setTimeout(() => {          
            winLossLogic(dice1,dice2);
        }, 700);
    } else{
        diceElements.forEach((element, index) => {            
                const result = index === 0 ? dice1 : dice2;
                element.src = `./images/dice${result}.png`;
        });
        winLossLogic(dice1,dice2);        

    }

}

function winLossLogic(dice1,dice2){

    if(dice1 > dice2){
        document.querySelector("h1").textContent = "👑 Player 1 Wins! 👑";
        document.querySelector("h1").style.fontSize = "4.3rem";

    }
    else if(dice2 > dice1){
        document.querySelector("h1").textContent = "👑 Player 2 Wins! 👑";
        document.querySelector("h1").style.fontSize = "4.3rem";
    }
    else{
        document.querySelector("h1").textContent = "Draw ! 🤷‍♂️🤷‍♀️";
        document.querySelector("h1").style.fontSize = "4.3rem";
    }

}
