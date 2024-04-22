import { CardStates } from "./Constants.js";
import Events from "./Events.js";

export default class EventJoseph extends Events
{
    constructor(name, starterDeckCurrent, starterDeckFoe, boardDeckCurrent, boardDeckFoe) 
    {
    super (name);

    
        this.starterDeckCurrent = starterDeckCurrent;
        this.starterDeckFoe = starterDeckFoe;

        this.boardDeckCurrent = boardDeckCurrent;
        this.boardDeckFoe = boardDeckFoe;

        
    }


    execute ()
    {
        console.log(this.starterDeckCurrent);
        console.log(this.starterDeckFoe);

        console.log(this.boardDeckCurrent);
        console.log(this.boardDeckFoe);

        console.log("eventJoseph working");

        let numeroRandom = Math.floor(Math.random() * 10);
        if (numeroRandom > 3){
            for (let i = 0; i < this.starterDeckCurrent.deck.length; i++) {
                this.starterDeckCurrent.deck[i].defense -= 1;
                this.starterDeckCurrent.deck[i].attack -= 1;
            }
            for (let i = 0; i < this.boardDeckCurrent.deck.length; i++) {
                this.boardDeckCurrent.deck[i].defense -= 1;
                this.boardDeckCurrent.deck[i].attack -= 1;
            }
            for (let i = 0; i < this.starterDeckFoe.deck.length; i++) {
                this.starterDeckFoe.deck[i].defense += 1;
                this.starterDeckFoe.deck[i].attack += 1;
            }
            for (let i = 0; i < this.boardDeckFoe.deck.length; i++) {
                this.boardDeckFoe.deck[i].defense += 1;
                this.boardDeckFoe.deck[i].attack += 1;
            } 
        }
        else if(numeroRandom <= 3){
            for (let i = 0; i < this.starterDeckCurrent.deck.length; i++) {
                this.starterDeckCurrent.deck[i].defense += 1;
                this.starterDeckCurrent.deck[i].attack += 1;
            }
            for (let i = 0; i < this.boardDeckCurrent.deck.length; i++) {
                this.boardDeckCurrent.deck[i].defense += 1;
                this.boardDeckCurrent.deck[i].attack += 1;
            }
            for (let i = 0; i < this.starterDeckFoe.deck.length; i++) {
                this.starterDeckFoe.deck[i].defense -= 1;
                this.starterDeckFoe.deck[i].attack -= 1;
            }
            for (let i = 0; i < this.boardDeckFoe.deck.length; i++) {
                this.boardDeckFoe.deck[i].defense -= 1;
                this.boardDeckFoe.deck[i].attack -= 1;
            }
        }

console.log(this.starterDeckCurrent, this.starterDeckFoe);
    }

}