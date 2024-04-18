import Phase from "./Phase.js";
import MessagePhases from "./MessagePhases.js";
export default class DiscardPhase extends Phase {
    constructor(name, hand, eventDeck, messages) {
        super(name);

        this.hand       = hand;
        this.eventDeck  = eventDeck;
        this.messages   = messages;
        this.countdownTexts = -1;
    }

    execute(){
        let selectedCard;
        let index;

        if (this.countdownTexts === -1) ///primero elimina todos los textos anteriores
        {

            if (this.messages.length === 0)
            {
                this.messages.splice(0);
                this.countdownTexts ++;
            }

            if (this.messages.length > 0)
            {
                for (let i = 0; i < this.messages.length; ++i)
                {
                    if (this.messages[i].timing === false)
                    {
                        index = this.messages.indexOf(this.messages[i]);
                        this.messages.splice(index, 1);

                    }

                }
                
                
                   
                    //this.countdownTexts ++;
                
            }

        }
            

        

        if (this.countdownTexts === 0) ///creamos los mensajes y cada mensaje tendra en orden numero ascendente
        {
            let texto = MessagePhases.create("Discard a card from your hand"); ////hay que hacer un split en x word

            texto.cutInHalf(35); ///si el texto es muy largo corta por la mitad

            this.messages.push(texto);

            console.log(this.messages);

            this.countdownTexts ++; 
     
        }

        if(this.hand.deck.length <= 4){
            return true;
        }
        else if (this.hand.isAnyCardSelected()){
            selectedCard = this.hand.getCardSelected();
            selectedCard.xPos = -500;
            selectedCard.yPos = 80000;
            this.eventDeck[0].deck.push(selectedCard);

            let index = this.hand.deck.indexOf(selectedCard);
            // console.log(selectedCard);
            // console.log(this.hand.deck);
            this.hand.deck.splice(index, 1);

            this.countdownTexts = -1;

            this.messages[0].mode = "OFF";

            return true;

        }

        //this.countdownTexts = -1;

        return false;
    }

}