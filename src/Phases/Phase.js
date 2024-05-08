export default class Phase{
    constructor(name){
        this.name           = name;
        
    }

    
    setParentDeck(card,objectDeck)
    {
        card.parentDeck = objectDeck; 
                                                   
    }
}