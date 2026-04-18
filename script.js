const Text = document.querySelector('.hello');

let wordList = ['SURAJ'];
let listWord = 0;
let wordLetter = 0;
let reverseType = false;

setInterval(() => {
  const current = wordList[listWord];

  if (!reverseType) {
    wordLetter++;
  } else {
    wordLetter--;
  }

  Text.innerText = current.slice(0, wordLetter);

  if (wordLetter === current.length) {
    reverseType = true;
  }

  if (wordLetter === 0 && reverseType) {
    reverseType = false;
    listWord = (listWord + 1) % wordList.length;
  }

}, 200);





