


export default class EventFactory {  //////////////DESPUES DE LA DEMO


        constructor (arrayDeck)
        {
            this.arrayDeck = arrayDeck //lo coge desde Game (this.deckArray)
            //console.log(eventData);
        }
    
        createEvent (name, currentTurn)
        {
            let event;
            let minionAttacker;
            let minionDefender;
            let weaponToEquip;
            let tableMinionDeck = this.arrayDeck[3] ///es el 3????
            let eventPreparation = this.arrayDeck[0] //crealo???
            let weaponsInPreparation = [];
            
    
            
                
                    switch(name)
                    {

                        case "attack": ///in this demo only statsChangers are available  

                        ///y poner deckEvent[i], los extras que quieres
    
                        minionAttacker = tableMinionDeck[currentTurn].giveSelectedMinion();
                        minionDefender = tableMinionDeck[currentTurn].giveSelectedMinion();
                        weaponToEquip = eventPreparation[currentTurn].giveSelectedWeapon();
                        
                        eventAttack = new EventAttack(name, minionAttacker, minionDefender, weaponToEqquip); //mejor desde factory esto
            
                            break;

                        case "coolDown":

                        for (let i = 0; i < eventPreparation[currentTurn].length; ++i) //esto en la factory
                        {
                            if (eventPreparation[i].category === weapon)
                            {
                                weaponsInPreparation.push(eventPreparation[i]);
                            }
                        }

                        eventCoolDown = new eventCoolDown(name, weaponsInPreparation); //en vez de new haz desde factory

                        //haz un for del eventPreparation deck y coge todos los que son weapon y bajale un turno de uso (los que se pueda eeee if 0 already then no)  
                            
                        
                            break;
    
    
                    }
    
                
             
            
            
            return event;   
        }
    
    
   
}