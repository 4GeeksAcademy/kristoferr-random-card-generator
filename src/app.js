import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  
  //build the card logic

  // // step 1: build value and suit array
  // const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  // const suits = ['♠', '♥', '♣', '♦']; //ascii

  // //console.log(suits[2], values[6], suits[2]);

  // // Generate random numbers from the array lengths to select a value and a suit
  // let randomValue = Math.floor(Math.random() * values.length);
  // let randomSuit = Math.floor(Math.random() * suits.length);
  
  // //console.log(suits[randomSuit], values[randomValue], suits[randomSuit]);

  // // Grab the HTML elements needed
  // let htmlTopSuitElement = document.querySelector('.top-suit');
  // let htmlValueElement = document.querySelector('.value');
  // let htmlBottomSuitElement = document.querySelector('.bottom-suit');

  // //Inject the card values into the DOM elements
  // htmlTopSuitElement.innerHTML = suits[randomSuit];
  // htmlValueElement.innerHTML = values[randomValue];
  // htmlBottomSuitElement.innerHTML = suits[randomSuit];

  // //Generate correct suit colors (heart/diamond = red, spade/club = black)
  // if(suits[randomSuit] === '♥' || suits[randomSuit] === '♦'){
  //   //add some dynamic styling
  //   htmlTopSuitElement.style = "color:red;text-align:left;padding:20px;font-size:50px;";
  //   htmlValueElement.style = "font-size:100px;font-weight:bold;";
  //   htmlBottomSuitElement.style = "color:red;text-align:right;padding:20px;font-size:50px;";
  // }
  // else{
  //   htmlTopSuitElement.style = "color:black;text-align:left;padding:20px;font-size:50px;";
  //   htmlValueElement.style = "font-size:100px;font-weight:bold;";
  //   htmlBottomSuitElement.style = "color:black;text-align:right;padding:20px;font-size:50px;";
  // }


  //Button handler with click event
  // let btn = document.querySelector('.dealme');
  // btn.addEventListener("click", function(){
  //   //alert('deal me a new card');

  // });


};

window.dealCard = function dealCard(){
  //alert('testing deal a card');

  // step 1: build value and suit array
  const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const suits = ['♠', '♥', '♣', '♦']; //ascii

  //console.log(suits[2], values[6], suits[2]);

  // Generate random numbers from the array lengths to select a value and a suit
  let randomValue = Math.floor(Math.random() * values.length);
  let randomSuit = Math.floor(Math.random() * suits.length);
  
  //console.log(suits[randomSuit], values[randomValue], suits[randomSuit]);

  // Grab the HTML elements needed
  let htmlTopSuitElement = document.querySelector('.top-suit');
  let htmlValueElement = document.querySelector('.value');
  let htmlBottomSuitElement = document.querySelector('.bottom-suit');

  //Inject the card values into the DOM elements
  htmlTopSuitElement.innerHTML = suits[randomSuit];
  htmlValueElement.innerHTML = values[randomValue];
  htmlBottomSuitElement.innerHTML = suits[randomSuit];

  //Generate correct suit colors (heart/diamond = red, spade/club = black)
  if(suits[randomSuit] === '♥' || suits[randomSuit] === '♦'){
    //add some dynamic styling
    htmlTopSuitElement.style = "color:red;text-align:left;padding:20px;font-size:50px;";
    htmlValueElement.style = "font-size:100px;font-weight:bold;";
    htmlBottomSuitElement.style = "color:red;text-align:right;padding:20px;font-size:50px;";
  }
  else{
    htmlTopSuitElement.style = "color:black;text-align:left;padding:20px;font-size:50px;";
    htmlValueElement.style = "font-size:100px;font-weight:bold;";
    htmlBottomSuitElement.style = "color:black;text-align:right;padding:20px;font-size:50px;";
  }

}
