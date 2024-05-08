import Phase from "./Phase.js"
import EventAttack from "../Events/EventAttack.js";
import TemporalMessage from "../Messages/TemporalMessages.js";
import { AttackPhases, EffectId, MessageCategory } from "../Constants.js";
import globals from "../globals.js";
export default class Attack extends Phase {
    constructor(name, attackerGrid, defenderGrid, attackerMinions, defenderMinions, messages, timers,buttons) {
        super(name);

        this.attackerGrid       = attackerGrid;
        this.defenderGrid       = defenderGrid;
        this.attackerMinions    = attackerMinions;
        this.defenderMinions    = defenderMinions;
        this.messages           = messages;
        this.timers             = timers;
        this.buttons            = buttons;
        this.display            = false;
        this.state              = AttackPhases.SELECTION;
        this.defending          = -1;
        this.attackerMinion;
        this.defenderMinion;
        this.damageDealed;
        this.blockedDamage;
    }
    execute() {
        switch (this.state) {
            case AttackPhases.SELECTION:
                this.defenderMinions.SetAllCardToNormal();
                if (this.attackerMinions.isAnyCardSelected()) {
                    this.attackerMinion = this.attackerMinions.getCardSelected();
                    this.defenderMinion = this.defenderMinions.getCardHover();
                    if (this.defenderMinion != undefined) {
                        if (this.isPosibleToAttack(this.attackerMinion, this.defenderMinion)) {
                            this.defenderMinion.setCardPosible();
                        } else {
                            this.defenderMinion.setCardNotPosible();
                        }
                    }
                    if (this.defenderMinions.isAnyCardSelected()) {
                        this.state = AttackPhases.COMPROBATION;
                    }
                }
                break;
    
            case AttackPhases.COMPROBATION:
                if (!this.attackerMinions.isAnyCardSelected() || !this.defenderMinions.isAnyCardSelected()) {
                    this.state = AttackPhases.SELECTION;
                } else {
                    this.defenderMinion = this.defenderMinions.getCardSelected();
                    if (this.isPosibleToAttack(this.attackerMinion, this.defenderMinion)) {
                        this.defenderMinion.setCardNormal();
                        this.state = AttackPhases.DEFEND;
                    } else {
                        let notPosible = TemporalMessage.create("Out of Range", 900, 500, 40, 2, "red", MessageCategory.DAMAGE);
                        this.messages.temporalText.push(notPosible);
                        return -1;
                    }
                }
                break;
    
            case AttackPhases.DEFEND:
                this.defending = this.defend();
                if (this.defending != -1) {
                    this.state = AttackPhases.ATTACK;
                }
                break;
    
            case AttackPhases.ATTACK:
                let countdown = 0;
                for (let i = 0; i < this.attackerMinion.events.length; ++i) {
                    for (let j = 0; j < this.attackerMinion.events[i].effects.length; ++j) {
                        if (this.attackerMinion.events.length != 0) {
                            if (this.attackerMinion.events[i].effects[j].value === EffectId.STUN) {
                                countdown++;
                            }
                        }
                    }
                }
                if (countdown > 0) {
                    this.state = AttackPhases.SELECTION;
                }
                if (countdown === 0 && this.isConfused() === false) {
                    let eventAttack = new EventAttack(EffectId.ATTACK, this.attackerMinion, this.defenderMinion, this.defending);
                    let D20Attack = eventAttack.D20();
                    this.damageDealed = eventAttack.execute(D20Attack);
                    let D20Block = eventAttack.D20();
                    this.blockedDamage = eventAttack.blocking(D20Block);
                    let trueDamage = (this.damageDealed - this.blockedDamage);
                    if (this.blockedDamage > 0) {
                        if (trueDamage <= 0) {
                            trueDamage = 0;
                        }
                    } else {
                        if (trueDamage <= 0) {
                            trueDamage = 1;
                        }
                    }
                    this.defenderMinion.hp -= trueDamage;
                    this.defenderMinion.damageRecived = (trueDamage);
                    let attack;
                    if (this.attackerMinion.weapon === undefined || this.attackerMinion.weapon.type === "melee") {
                        globals.gameData.ataques[0].quantity++;
                        if (D20Attack <= 3) {
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20, 25, 2, "darkorange", MessageCategory.DAMAGE);
                        } else if (D20Attack >= 18) {
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived + "!", this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20, 55, 2, "crimson", MessageCategory.DAMAGE);
                        } else {
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20, 40, 2, "red", MessageCategory.DAMAGE);
                        }
                    } else {
                        globals.gameData.ataques[1].quantity++;
                        if (D20Attack <= 3) {
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20, 25, 2, "#48C9B0", MessageCategory.DAMAGE);
                        } else if (D20Attack >= 18) {
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived + "!", this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20, 55, 2, "#145A32", MessageCategory.DAMAGE);
                        } else {
                            attack = TemporalMessage.create("-" + this.defenderMinion.damageRecived, this.defenderMinion.xPos + 20, this.defenderMinion.yPos + 20, 40, 2, "#1E8449", MessageCategory.DAMAGE);
                        }
                    }
                    this.messages.temporalText.push(attack);
                    this.state = AttackPhases.IS_ANY_MINION_DEAD;
                } else {
                    this.state = AttackPhases.IS_ANY_MINION_DEAD;
                }
                break;
    
            case AttackPhases.IS_ANY_MINION_DEAD:
                for (let i = 0; i < this.defenderMinions.deck.length; i++) {
                    if (this.defenderMinions.deck[i].hp <= 0) {
                        this.defenderMinions.deck.splice(i, 1);
                    }
                }
                if (this.attackerMinion.weapon != undefined && (this.attackerMinion.weapon.durability <= 0 || (this.attackerMinion.weapon.amount <= 0 && this.attackerMinion.weapon.amount != null))) {
                    this.attackerMinion.weapon = undefined;
                }
                if (this.defenderMinion.weapon != undefined && (this.defenderMinion.weapon.durability <= 0 || (this.defenderMinion.weapon.amount <= 0 && this.defenderMinion.weapon.amount != null))) {
                    this.defenderMinion.weapon = undefined;
                }
                this.state = AttackPhases.SELECTION;
                return true;
        }
        return false;
    }
    

    isConfused() {
        let confused = false;
        let random = Math.floor(Math.random() * 2);
        for (let i = 0; i < this.attackerMinion.events.length; ++i) {
            for (let j = 0; j < this.attackerMinion.events[i].effects.length; ++j) {
                if (this.attackerMinion.events[i].effects[j].value === EffectId.CONFUSION) {
                    if (random === 0) {
                        confused = true;
                    }
                }
            }
        }
        return confused;
    }
    

    returnDamageDealed(){
        return this.damageDealed;
    }
    defend() {
        // Si el defensor tiene un arma y está aturdido, no puede parar.
        if (this.defenderMinion.weapon != undefined && this.isStuned()) {
            console.log("You're stunned, you can't parry.");
            this.display = false;
            return false;
        } 
        
        // Si el defensor tiene un arma, se muestra la opción de parar.
        else if (this.defenderMinion.weapon != undefined) {
            this.display = true;
            // Si el botón de no parar está presionado, se cancela la defensa.
            if (this.buttons[1][0].isPressed) {
                console.log("Pressed not defend.");
                this.display = false;
                return false;
            } 
            // Si el botón de parar está presionado, se verifica si está confundido y se decide si se defiende o no.
            else if (this.buttons[1][1].isPressed) {
                if (!this.isConfused()) {
                    console.log("Pressed defend.");
                    this.display = false;
                    return true;
                } else {
                    console.log("You're confused and fail the parry.");
                    this.display = false;
                    return false;
                }
            } else {
                return -1;
            }
        } 
        // Si el defensor no tiene un arma, no puede parar.
        else {
            return false;
        }
    }

    isPosibleToAttack(attackerMinion, defenderMinion) {
        let distanceX = (attackerMinion.xPos + attackerMinion.xSize) - (defenderMinion.xPos + defenderMinion.xSize); 
        let distanceY = (attackerMinion.yPos + attackerMinion.ySize) - (defenderMinion.yPos + defenderMinion.ySize); 
    
        if ((attackerMinion.weapon === undefined || attackerMinion.weapon.type === "melee") && Math.abs(distanceX) < 100 && Math.abs(distanceY) < 300) {
            return true;
        } 
        else if (attackerMinion.weapon !== undefined && attackerMinion.weapon.type === "range" && Math.abs(distanceX) < 200 && Math.abs(distanceY) < 400) {
            return true;
        } 
        else {
            return false;
        }
    }
    

    isPosibleToAttackHover(attackerMinion, defenderMinion) {
        let distanceX = (attackerMinion.xPos + attackerMinion.xSize) - (defenderMinion.xPos + defenderMinion.xSize); 
        let distanceY = (attackerMinion.yPos + attackerMinion.ySize) - (defenderMinion.yPos + defenderMinion.ySize); 
    
        if ((attackerMinion.weapon === undefined || attackerMinion.weapon.type === "melee") && Math.abs(distanceX) < 100 && Math.abs(distanceY) < 300) {
            return true;
        } 
        else if (attackerMinion.weapon !== undefined && attackerMinion.weapon.type === "range" && Math.abs(distanceX) < 200 && Math.abs(distanceY) < 400) {
            return true;
        } 
        else {
            return false;
        }
    }
    

    isConfused() {
        let random = Math.floor(Math.random() * 2);
        for (let i = 0; i < this.defenderMinion.events.length; ++i) {
            for (let j = 0; j < this.defenderMinion.events[i].effects.length; ++j) {
                if (this.defenderMinion.events[i].effects[j].value === EffectId.CONFUSION && random === 0) {
                    return true;
                }
            } 
        }
        return false;
    }
    
    isStuned() {
        for (let i = 0; i < this.defenderMinion.events.length; ++i) {
            for (let j = 0; j < this.defenderMinion.events[i].effects.length; ++j) {
                if (this.defenderMinion.events[i].effects[j].value === EffectId.STUN) {
                    return true;
                }
            } 
        }
        return false;
    }
    
}