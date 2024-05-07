import { CardStates } from "../Constants.js";
import Events from "./Events.js";

export default class EventDuration extends Events
{
    constructor(name, deckEvents, preparedDeck, currentBoardMinions, foeBoardMinions, phase) 
    {
    super (name);

    
        this.deckEvents = deckEvents;
        this.preparedDeck = preparedDeck;
        this.currentBoardMinions = currentBoardMinions;
        this.foeBoardMinions = foeBoardMinions;
        this.phase = phase;
    }


    execute()
    {

        let selectedEvent;
        let affectedBoard;
        let affectedMinion;
        let index;

        if (this.preparedDeck.isAnyEventUsed())
        {
            selectedEvent = this.preparedDeck.getEventUsed();
            console.log(selectedEvent);
            for (let i = 0; i < selectedEvent.length; i++) {
                
                if (selectedEvent[i].getDuration() > 0 && this.phase === 0)
                {
                    selectedEvent[i].reduceDuration();
                    //selectedEvent[i].state = CardStates.PREPARED; /////
                    
        
                }
                if (selectedEvent[i].getDuration() === 0 && this.phase === 1)
                    {
                         
                            if (selectedEvent[i].type === "buff" || selectedEvent[i].type === "defensive")
                                {
                                    affectedBoard = this.currentBoardMinions;
                                }
                            
                            if (selectedEvent[i].type === "debuff" || selectedEvent[i].type === "offensive")
                                {
                                    affectedBoard = this.foeBoardMinions;
                                }

                            console.log(affectedBoard);
                            ///////////////////////////////////////////////////////////////////////////////////////////////////////////


                            // for (let j = 0; j < affectedBoard.deck.length; ++j)
                            // {
                            //     console.log(affectedBoard);
                            //     for (let k = 0; k < affectedBoard.deck[j].events.length; ++k)
                            //     {
                            //         for (let l = 0; l < selectedEvent[i].events.length; ++l)
                            //             {
                            //                 console.log(selectedEvent[i].events);
                            //                 console.log(affectedBoard.deck[j].events[k].name);
                            //                 if (affectedBoard.deck[j].events[k].parentEventCard === selectedEvent[i]) ///busca aqui el parentDeck porqwue vento id se puede repetir
                            //                     {
                            //                         affectedMinion = affectedBoard.deck[j];
                            //                     }
                            //             }
                            //     }
                                
                            // }


                            affectedMinion = affectedBoard.findSelectedEventInMinion(selectedEvent[i]);
                            ///////////////////////////////////////////////////////////////////////////////////////////////////////////
                            console.log(affectedMinion);
                           

                            if (selectedEvent[i].type === "buff" || selectedEvent[i].type === "debuff")
                                {
                                    affectedMinion.attack = affectedMinion.attack - selectedEvent[i].getAtk();
                                    affectedMinion.defense = affectedMinion.defense - selectedEvent[i].getDef();
                                }


                        ///los efectos que tienen duration zero quitarlos del minion////////////////////
                            
                        // for (let m = 0; m < affectedMinion.events.length; ++m)
                        //     {
                        //         for (let z = 0; z < selectedEvent[i].events.length; ++z)
                        //             {
                        //                 console.log("entra");
                        //                 console.log(affectedMinion.events[m].name);
                        //                 console.log(selectedEvent[i].events);
                        //                 if (affectedMinion.events[m].name === selectedEvent[i].events[z].value)
                        //                     {
                        //                         index = affectedMinion.events.indexOf(affectedMinion.events[m]);
                                                
                        //                         affectedMinion.events.splice(index, 1);
                        //                     }
                        //             }  
                        //     }

                        affectedMinion.deleteDesiredEffect(selectedEvent[i]);

                        //////////////////////////////////////////////////////////////////////////////////
                        
                        /////si es joseph o alguna carta de solo aparecer una vez, no se devuelve a la baraja deckEvents
                        selectedEvent[i].setToBaseDuration();
                        this.deckEvents.deck.push(selectedEvent[i]);

                        index = selectedEvent[i].parentDeck.deck.indexOf(selectedEvent[i]);

                        selectedEvent[i].parentDeck.deck.splice(index,1); ///splice con la parentDeck que termina al ultimo
                        
                        selectedEvent[i].xPos = -500;
                        selectedEvent[i].yPos = -500;

                   }
            }
                
        }

    }    
   

}

    