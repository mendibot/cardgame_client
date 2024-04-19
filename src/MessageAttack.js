import Message from "./Message.js";

export default class MessageAttack extends Message{
    constructor(texto, damage, attacker, defender)
    {
        super(texto);

        this.texto = [texto + damage];
        this.damage = damage;
        this.xPos = defender.xPos +20
        this.yPos = defender.yPos +20;
        this.defender = defender;
        this.timingToAttack = false;
    }

    static create (texto, damage, attacker, defender)
    {
        return new MessageAttack(texto, damage, attacker, defender);
    }
    
}