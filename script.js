'use strict';

//selecting elements
const score0El = document.getElementById('score--0');
const score1El = document.getElementById('score--1');
const diceEl =  document.querySelector('.dice');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const player0El = document.querySelector('.player--0'); 
const player1El = document.querySelector('.player--1'); 

// starting conditions
let gameOn = true;
let currentScore = 0;
score0El.textContent = 0;
score1El.textContent = 0;
const scores = [0,0];
let activePlayer = 0;
diceEl.classList.add('hidden');

//switch player function
 const switchPlayer = function(){
   document.getElementById(`current--${activePlayer}`).textContent = 0;
   activePlayer = activePlayer === 0 ? 1 : 0;
   currentScore = 0;
   // Toggle active class for visual feedback
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
 }


//rolling dice functionality
btnRoll.addEventListener("click",function(){
  if(gameOn){ //1.generating a random dice roll 
  const dice = Math.trunc(Math.random()*6) + 1;
  //2.display dice
  diceEl.classList.remove('hidden');
  diceEl.src = `dice-${dice}.png `;
//3.check for  rolled 1: if true, switch to next player
if(dice !== 1){
    //add dice to current score
    currentScore += dice;
    document.getElementById(`current--${activePlayer}`).textContent = currentScore;
} else {
  switchPlayer();
}
}
}
);


btnHold.addEventListener("click",function(){
  if(gameOn){
scores[activePlayer] += currentScore;
document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer];
if(scores[activePlayer] >= 100){
  gameOn = false;
  diceEl.classList.add('hidden');
  document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
  document.querySelector(`.player--${activePlayer}`).classList.remove('player--active');
}else{
  switchPlayer();
}
  }
});


btnNew.addEventListener("click",function(){
location.reload();
diceEl.classList.add('hidden');
});


 // Modal functionality
const modal = document.getElementById('howToPlayModal');
const learnMoreBtn = document.getElementById('learnMoreBtn');
const closeBtn = document.querySelector('.close');

// Show modal on page load (optional - remove if you don't want this)
window.addEventListener('load', () => {
  modal.classList.remove('hidden');
});

// Open modal when clicking Learn More
if (learnMoreBtn) {
  learnMoreBtn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.remove('hidden');
  });
}

// Close modal when clicking X button
if (closeBtn) {
  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
  });
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.add('hidden');
  }
});

// Close modal with Escape key
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    modal.classList.add('hidden');
  }
});


