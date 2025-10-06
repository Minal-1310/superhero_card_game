const BASE_URL = "https://www.superheroapi.com/api.php/225be258efe06870670ccf42180a6528/";

let comp1Score = 0;
let userScore = 0;
let comp2Score = 0;
let chosenStat = '';

const intelButton = document.querySelector(".btn1");
const strengthButton = document.querySelector(".btn2");
const speedButton = document.querySelector(".btn3");
const durabilityButton = document.querySelector(".btn4");
const powerButton = document.querySelector(".btn5");
const combatButton = document.querySelector(".btn6");


const powerStats = [intelButton, strengthButton, speedButton, durabilityButton, powerButton, combatButton];
const powervalues = [intelButton, strengthButton, speedButton, durabilityButton, powerButton, combatButton];
//display cards
function displaycardData(data, cardSelector) {
    const card = document.querySelector(cardSelector);
    card.querySelector('h3').innerText = data.name;
    card.querySelector('img').src = data.image.url;
    
    const powerStats = data.powerstats;
    // console.log(data);
    globalIntelligence = powerStats.intelligence;
    globalstrength = powerStats.strength;
    globalspeedvalue = powerStats.speed;
    globaldurability = powerStats.durability;
    globalpower =powerStats.power;
    globalcombat = powerStats.combat;
    // console.log(powerStats);

    card.querySelector('.intelligence').innerText = `Intelligence:${powerStats.intelligence}`;
    card.querySelector('.strength').innerText = `Strength:${powerStats.strength}`;
    card.querySelector('.speed').innerText = `Speed:${powerStats.speed}`;
    card.querySelector('.durability').innerText = `Durability:${powerStats.durability}`;
    card.querySelector('.power').innerText = `Power:${powerStats.power}`;
    card.querySelector('.combat').innerText = `Combat:${powerStats.combat}`;
}

// const randomId= Math.floor(Math.random() * 731)+1;
let randomId= 55;
// let randomId2= Math.floor(Math.random() * 731)+1;
let randomId2= 55;
let randomId3= 60;

while(randomId === randomId2 || randomId2 === randomId3 || randomId3 === randomId){
    randomId= Math.floor(Math.random() * 731)+1;
    randomId2= Math.floor(Math.random() * 731)+1;
    randomId3= Math.floor(Math.random() * 731)+1; 
    // console.log(randomId3);
    // console.log(randomId2);
    // console.log(randomId);
}
fetchcardData(randomId, '.card1');
fetchcardData(randomId2, '.card2');
fetchcardData(randomId3, '.card3');

//fetch api card data
async function fetchcardData(id, card) {
    try{
        const response = await fetch(`${BASE_URL}${id}`);
        const data= await response.json();
        const powerstats = data.powerstats; 

       // const isNullVal = Object.values(powerstats).some(stat => stat === 'null');

        if(powerstats.intelligence === 'null' || powerstats.strength === 'null' || 
            powerstats.speed === 'null' || powerstats.durability === 'null'||
             powerstats.power === 'null' || powerstats.combat === 'null'){
                const newrandomId = Math.floor(Math.random() * 731)+1;
                fetchcardData(newrandomId, card);
           }
        else{
           // console.log(error);
        }
        displaycardData(data, card);
    }
    catch(error){
        console.error("error", error);
    }
}
const comparebtn = document.getElementsByClassName('compare-btn');
comparebtn.disabled = true;

document.querySelector(".next-btn").disabled= true;
 function comparing(){
    const powerstats = ['intelligence', 'strength', 'speed', 'durability', 'power', 'combat'];
    const cardValues = [];
    for (let i = 0; i < powerstats.length; i++) {
    const stat = powerstats[i];
//console.log((document.querySelector(`.card1 .${stat}`).innerText.split(':')[1]));
    const values = [
        parseInt(document.querySelector(`.card1 .${stat}`).innerText.split(':')[1]),
        parseInt(document.querySelector(`.card2 .${stat}`).innerText.split(':')[1]),
        parseInt(document.querySelector(`.card3 .${stat}`).innerText.split(':')[1])
    ];
    cardValues.push(values);
}
console.log(cardValues);
    let userValue = 0;
    let comp1Value = 0;
    let comp2Value = 0;

    const index = powerstats.indexOf(chosenStat);
    if (chosenStat !== -1) {
        console.log(chosenStat);
        comp1Value = cardValues[chosenStat-1][0];
        userValue = cardValues[chosenStat-1][1];
        comp2Value = cardValues[chosenStat-1][2];

        if (userValue > comp1Value && userValue > comp2Value) {
            userScore++;
        }
        else if (comp1Value > userValue && comp1Value > comp2Value){
            comp1Score++;
        }   
        else if (comp2Value > userValue && comp2Value > comp1Value){
            comp2Score++;
        } 
        else if (comp1Value == userValue && userValue == comp2Value && comp2Value == comp1Value){
            comp1Score++; 
            userScore++; 
            comp2Score++;
        }
        else if (comp1Value == userValue){
            comp1Score++; 
            userScore++; 
        }
        else if (comp2Value == userValue){
            comp2Score++; 
            userScore++; 
        }
        else if (comp2Value == comp1Value){
            comp2Score++; 
            comp1Score++; 
        }
        // console.log(comp1Score);
        // console.log(userScore);
        // console.log(comp2Score);
        document.querySelector('.user-score').innerText = userScore;
        document.querySelector('.comp1-score').innerText = comp1Score;
        document.querySelector('.comp2-score').innerText = comp2Score;
        endGame();
}
 }

 //draw game, winner condition
 function endGame() {
    if((comp1Score === userScore)===5 || (userScore === comp2Score)===5 || (comp2Score === comp1Score)===5 || (comp1Score === comp2Score === userScore)===5){
        showWinner("It's  a Draw!!");
        document.querySelector('.main-container').classList.add('hidden');
    }
    else if(comp1Score === 5) {
        console.log("comp1 winner");
        showWinner("Computer 1 is winner!!");
        document.querySelector('.main-container').classList.add('hidden');
    }
    else if(userScore === 5) {
        console.log("user winner");
        showWinner("User is winner!!");
        document.querySelector('.main-container').classList.add('hidden');
    }
    else if(comp2Score === 5) {
        console.log("comp2 winner");
        showWinner("Computer 2 is winner!!");
        document.querySelector('.main-container').classList.add('hidden');
    }
}
powerStats.forEach(button=> button.disabled = false);
comparebtn.disabled = true;

function showWinner(message){
    const winnerContainer = document.querySelector('.winner-container div');
    winnerContainer.innerText = message;
    winnerContainer.style.display = 'block';
}
document.querySelector(".compare-btn").addEventListener("click", function(){
    if(chosenStat != ''){
        document.querySelector('.card-inner1').classList.add('flipped');
    document.querySelector('.card-inner2').classList.add('flipped');
    document.querySelector('.card-inner3').classList.add('flipped');
    console.log("clicked")
    comparing();
    // [intelButton, strengthButton, speedButton, durabilityButton, powerButton, combatButton]
    powervalues.forEach(button => {
        button.disabled = true;
 });
    document.querySelector(".next-btn").disabled= false;
    document.querySelector(".compare-btn").disabled= true;
    }
});
      document.querySelector(".next-btn").addEventListener("click", async function(){
      //console.log("clicked");
      document.querySelector('.card-inner1').classList.toggle('flipped');
      document.querySelector('.card-inner2').classList.toggle('flipped');
      document.querySelector('.card-inner3').classList.toggle('flipped');
   
    let randomId = getnewbtnId();
    let randomId2 = getnewbtnId();
    let randomId3 = getnewbtnId();
    while(randomId === randomId2 || randomId2 === randomId3 || randomId3 === randomId){
        randomId= Math.floor(Math.random() * 731)+1;
        randomId2= Math.floor(Math.random() * 731)+1;
        randomId3= Math.floor(Math.random() * 731)+1; 
        // console.log(randomId3);
        // console.log(randomId2);
        // console.log(randomId);
    }
    document.querySelector(".next-btn").disabled= true;
    document.querySelector(".compare-btn").disabled= true;
    //[intelButton, strengthButton, speedButton, durabilityButton, powerButton, combatButton]
    powervalues.forEach(button => {
        button.disabled = false;
        button.classList.remove('spl-animation');
 });
    await Promise.all([
        fetchcardData(randomId, '.card1'),
        fetchcardData(randomId2, '.card2'),
        fetchcardData(randomId3, '.card3')
    ]);
});
function getnewbtnId() {
    return Math.floor(Math.random() * 731) + 1; 
}

let lastclikedBtn = null;
//  [intelButton, strengthButton, speedButton, durabilityButton, powerButton, combatButton]
 powervalues.forEach(button => {
    button.addEventListener("click", function() {
        if(lastclikedBtn){
            lastclikedBtn.classList.remove('spl-animation');
        }
        chosenStat = button.className.replace('btn', ''); 
        console.log(chosenStat);
        document.querySelector(".compare-btn").disabled= false;
        button.classList.add('spl-animation');
        lastclikedBtn = button;
    });
});
    document.querySelector('#start-btn').addEventListener('click', function() {
        alert("Instructions:\n1. Click on Start game button .\n2. Select a Powerstat to compare.\n3. Click 'Compare' to see the results.\n4. Click on next Round button.\n !!Good luck!");
    //console.log("cliked");
    //document.querySelector('.start-container').style.display= 'none';
    const mainContainer = document.querySelector('.main-container');
    const startContainer =document.querySelector('.start-container');

    startContainer.classList.add('moved');
    mainContainer.classList.remove('hidden'); 
    setTimeout(() => {
        mainContainer.classList.add('visible'); 
        startContainer.classList.add('visible');
   }, 10);
});



