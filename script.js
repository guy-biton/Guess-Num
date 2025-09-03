'use strict';

// console.log(document.querySelector('.message').textContent);
// document.querySelector('.message').textContent = 'Correct Number 👌';
// document.querySelector('.number').textContent = 13;
// document.querySelector('.score').textContent = 10;
// document.querySelector('.guess').value = 23;
// console.log(document.querySelector('.guess').value);'

let score = 20;
const secretNumber = Math.trunc(Math.random() * 20) + 1;
document.querySelector('.btn.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);

  // When theres is no input
  if (!guess) {
    document.querySelector('.message').textContent = 'No Number 😒';
    // Player Wins
  } else if (guess === secretNumber) {
    document.querySelector('.message').textContent = 'Correct Number 👌';
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    document.querySelector('.number').textContent = secretNumber;
    if (score > Number(document.querySelector('.highscore').textContent))
      document.querySelector('.highscore').textContent = score;
  }
  else if (guess !== secretNumber) {
    if (score > 1) {
      document.querySelector('.message').textContent = guess > secretNumber ? 'Too High 📈' : 'Too Low 📉';
      score -= 1;
      document.querySelector('.score').textContent = score;
      // Player losing
    } else {
      document.querySelector('.message').textContent = 'You Lost 💀 ';
      score -= 1;
      document.querySelector('.score').textContent = score;
    }
  }

  // When play press again
  document.querySelector('.btn.again').addEventListener('click', function () {
    score = 20;
    document.querySelector('body').style.backgroundColor = '#222';
    document.querySelector('.message').textContent = 'Start Guessing....';
    const secretNumber = Math.trunc(Math.random() * 20) + 1;
    document.querySelector('.number').textContent = '?';
    document.querySelector('.score').textContent = '20';
    document.querySelector('.guess').value = '';
  })
});
