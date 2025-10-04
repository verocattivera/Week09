
/* ----------------------------------------------------- */
// We need tp create a class called Card, Deck and Player
// 1. Instantiate the Deck.
// Create 2 players
// Shuffle deck
// Loop 26 times and
//    Give card 1 to player 1
//    Give card 2 to player 2
//    Check which card is higher and give a point to that player
// When we don't have more cards, check which player had more points and display the name
/* ----------------------------------------------------- */

class Card {
    constructor(suit,name, value) {
      this.suit = suit; // ex. diamond, spade, heart or club
      this.name = name;  //ex. ace, queen, 2, king
      this.value = value; // ex for an ace the value will be 14, for a king 13, etc.
  }
}

class Deck {
    constructor(){
      this.cards=[]; // an array because each deck has 52 cards
      this.suits = ["Diamonds", "Hearts", "Clubs","Spades"];
      this.names = ["Ace", "2", "3", "4", "5", "6", "7" ,"8", "9","10", "Jack", "Queen", "King"];
      this.values = [14, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
  }

    createDeck(){
      for (let i=0; i<this.suits.length; i++){  //looping for all the 4 suits
        for (let j=0; j<this.names.length; j++){  // looping for all the names of the cards
          this.cards.push(new Card(this.suits[i],this.names[j],this.values[j])) // assigning each card the name and value
        }
      }
      return this.cards  
  }

  dealDeck(players, shuffledDeck){ // dividing the deck in between the 2 players
    let cardsPlayer1 = shuffledDeck.splice(0,26); //removing the first 26 for player 1
    for (let i = 0; i<cardsPlayer1.length; i++){
      players[0].deck.push(cardsPlayer1[i]);
    }

    for (let i = 0; i<shuffledDeck.length; i++){ // assigning the rest of the cards for player2
      players[1].deck.push(shuffledDeck[i]);
    }
  }
  
  shuffledDeck(){ //shuffle all the cards with the pre-programmed function
      const shuffledDeck = [];
        for (let i=0; i < 52; i++){
          let randomPosition = Math.floor((this.cards.length - i)* Math.random());
          let randomitem = this.cards.splice(randomPosition,1);
          shuffledDeck.push(randomitem);
        }
        return shuffledDeck;
    }
}

class Players{ 
  constructor(name){ 
    this.name = name; //player name
    this.score = 0; //player final score
    this.deck = []; //player deck
  }
}

class Game{
  constructor(){
    this.players = [];
  }
  
  start(){

    //enter players name and assign them to the players class
    alert("**** War Game ****");
    let player1 = prompt("Enter first player's name");
    let player2 = prompt("Enter second player's name");
    // this.players.push(new Players("vero"));
    // this.players.push(new Players("tere"));
    this.players.push(new Players(player1));
    this.players.push(new Players(player2));

    alert('**** Game of War is about to start ****');

    //create the deck and suffle it
    let newDeck = new Deck();
    newDeck.createDeck();

    let shuffledDeck = newDeck.shuffledDeck();

    //assign half of the shuffled deck to each player
    newDeck.dealDeck(this.players,shuffledDeck);

    //finally play the game
    this.playGame();

    //lets find out who won
    this.endGame();

  }

  playGame(){

    let turn = 0;
      /// while the players 1 and players 2 deck is not empty
    while (this.players[0].deck.length !==0 && this.players[1].deck.length !==0){ 

      let player1Card = this.players[0].deck.pop()[0]; //removes the last element of the array
      let player2Card = this.players[1].deck.pop()[0];

      if (player1Card.value > player2Card.value){ //veryfy if the winner i splayer1

        this.players[0].score +=1;
        turn +=1;
        console.log(`****Turn: ${turn}****`);
        console.log(`Player 1: ${this.players[0].name} card: ${player1Card.name} of ${player1Card.suit}`);
        console.log(`Player 2: ${this.players[1].name} card: ${player2Card.name} of ${player2Card.suit}`);
        console.log(`The winner of this round is Player 1: ${this.players[0].name}`)
      }
      else if (player2Card.value > player1Card.value){ //verify is the winner is player2
        this.players[1].score +=1;
        turn +=1;
        console.log(`****Turn: ${turn}****`);
        console.log(`Player 1: ${this.players[0].name} card: ${player1Card.name} of ${player1Card.suit}`);
        console.log(`Player 2: ${this.players[1].name} card: ${player2Card.name} of ${player2Card.suit}`);
        console.log(`The winner of this round is Player 2: ${this.players[1].name}`)
      }
      else{ // then it is a tied game
        turn +=1;
        console.log(`****Turn: ${turn}****`); 
        console.log(`Player 1: ${this.players[0].name} card: ${player1Card.name} of ${player1Card.suit}`);
        console.log(`Player 2: ${this.players[1].name} card: ${player2Card.name} of ${player2Card.suit}`);
        console.log(`No winner, it is tie`)
      }
    }
  }

  endGame(){
    //check to see which players score is greater
    if (this.players[0].score > this.players[1].score){ // if player 1 score is greater
      console.log(`The final winner is ${this.players[0].name} `);
      alert('****** Game over *******' + '\n**** The winner is: Player 1 ' +  this.players[0].name + ' with a score: ' 
        + this.players[0].score + '\n**** The looser is: Player 2 ' + this.players[1].name + ' with a score: ' + this.players[1].score)
      }
    else if (this.players[1].score > this.players[0].score){// if player 2 score is greater
      console.log(`The final winner is ${this.players[1].name} `);
      alert('****** Game over *******' + '\n**** The winner is: Player 2 ' +  this.players[1].name + ' with a score: ' 
        + this.players[1].score + '\n**** The looser is: Player 1 ' + this.players[0].name + ' with a score: ' + this.players[0].score)
      
  }
    else {// then it is tie
      console.log(`It was a tie, no body winns `);
      alert('****** it was a tie, nobody winns *******\n' + 'Player 1 ' + this.players[0].name + 's score was: ' + this.players[0].score +
        ' and Player 2 ' + this.players[1].name + 's score was: ' + this.players[1].score )
      
    }
  }
}

//Lets play a game of War

let game = new Game();
game.start();

