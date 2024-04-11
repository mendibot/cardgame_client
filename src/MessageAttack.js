import Message from "./Message.js";

export default class MessageAttack extends Message{
    constructor(texto, damage, attacker, defender)
    {
        super(texto);

        this.texto = [texto + damage];
        this.damage = damage;
        this.xPos = attacker.xPos
        this.yPos = attacker.yPos -20;
        this.defender = defender;
    }

    static create (texto, damage, attacker, defender)
    {
        return new MessageAttack(texto, damage, attacker, defender);
    }
    
}