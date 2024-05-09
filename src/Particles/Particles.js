import { particleState,ParticleType } from "../Constants.js";
import Physics from "../Physics/Physics.js";
import globals from "../globals.js";
 export default class Particles{
    constructor(id,state,xPos,yPos,radius,alpha,physics,timeToFade,color){

        this.id             = id;
        this.state          = state;
        this.xPos           = xPos
        this.yPos           = yPos;
        this.radius         = radius;
        this.alpha          = alpha;
        this.physics        = physics;
        this.color          = color;
        this.fadeCounter    = 0;
        this.timeToFade     = timeToFade;


    }


    static initExplosion(x, y, particlesArray) {
        const numparticles = 6;
        const xInit = x;
        const yInit = y;
        const yMax = y + 100;
        const radius = 3;
        const timeToFadeMax = 2;
        const alpha = 1.0;
        const Y = Math.random() * (yMax - yInit) + yInit;
    
        for (let i = 0; i < numparticles; i++) {
            const velocity = Math.random() * 50 + 5;
            const aceleration = 2;
            const physics = new Physics(velocity, aceleration);
            const timeToFade = timeToFadeMax;
    
            const particle = new Particles(ParticleType.EXPLOSION, particleState.ON, xInit, Y, radius, alpha, physics, timeToFade, "#ADD8E6");
    
            const angle = Math.random() * Math.PI * 2;
            particle.physics.vx = particle.physics.vlimit * Math.cos(angle);
            particle.physics.vy = particle.physics.vlimit * Math.sin(angle);
            particle.physics.ax = particle.physics.aLimit * Math.cos(angle);
    
            particlesArray.push(particle);
        }
    }

    static initBlood(x, y, particlesArray) {
        const numparticles = 500;
        const xInit = x + 50;
        const yInit = y + 50;
        const yMax = y + 50;
        const radius = 3;
        const timeToFadeMax = 2;
        const alpha = 1.0;
        const Y = Math.random() * (yMax - yInit) + yInit;
    
        for (let i = 0; i < numparticles; i++) {
            const velocity = Math.random() * 50 + 5;
            const aceleration = 2;
            const physics = new Physics(velocity, aceleration);
            const timeToFade = timeToFadeMax;
    
            const particle = new Particles(ParticleType.EXPLOSION, particleState.ON, xInit, Y, radius, alpha, physics, timeToFade, "Red");
    
            const angle = Math.random() * Math.PI * 2;
            particle.physics.vx = particle.physics.vlimit * Math.cos(angle);
            particle.physics.vy = particle.physics.vlimit * Math.sin(angle);
            particle.physics.ax = particle.physics.aLimit * Math.cos(angle);
            particle.physics.ay = 100;
    
            particlesArray.push(particle);
        }
    }

    
    
    update(particlesArray) {
        let particle = this;
        particle.fadeCounter += globals.deltaTime;
        switch (particle.id) {
            case ParticleType.EXPLOSION:
                this.updateExplosion(particle,particlesArray);
                break;
            case ParticleType.EXPLOSION:
                this.updateBlood(particle,particlesArray);
                break;
            
        
            default:
                break;
        }
       
    

    }
    updateExplosion(particle,particlesArray){
        switch (particle.state) {
            case particleState.ON:
                if (particle.fadeCounter > particle.timeToFade) {
                    particle.fadeCounter = 0;
                    particle.state = particleState.FADE;
                }
                break;
    
            case particleState.FADE:
                particle.alpha -= 0.25;
                if (particle.alpha <= 0) {
                    particle.state = particleState.OFF;
                }
                break;
    
            case particleState.OFF:
                const indexSpriteRemove1 = particlesArray.indexOf(particle);
                particlesArray.splice(indexSpriteRemove1, 1);
                break;
    
            default:
        }
    
        particle.physics.vx += particle.physics.ax * globals.deltaTime;
        particle.physics.vy += particle.physics.ay * globals.deltaTime;
        const velModule = Math.sqrt(Math.pow(particle.physics.vx, 2) + Math.pow(particle.physics.vy, 2));
    
        if (velModule < 1) {
            particle.physics.vx = 0;
            particle.physics.vy = 0;
        }
    
        particle.xPos += particle.physics.vx * globals.deltaTime;
        particle.yPos += particle.physics.vy * globals.deltaTime;
    }

    updateBlood(particle,particlesArray){
        switch (particle.state) {
            case particleState.ON:
                if (particle.fadeCounter > particle.timeToFade) {
                    particle.fadeCounter = 0;
                    particle.state = particleState.FADE;
                }
                break;
            case particleState.FADE:
                particle.alpha -= 0.25;
                if (particle.alpha <= 0) {
                    particle.state = particleState.OFF;
                }
                break;
    
            case particleState.OFF:
                const indexSpriteRemove1 = particlesArray.indexOf(particle);
                particlesArray.splice(indexSpriteRemove1, 1);
                break;
    
            default:
        }
    
        particle.physics.vx += particle.physics.ax * globals.deltaTime;
        particle.physics.vy += particle.physics.ay * globals.deltaTime;
        const velModule = Math.sqrt(Math.pow(particle.physics.vx, 2) + Math.pow(particle.physics.vy, 2));
    
        if (velModule < 1) {
            particle.physics.vx = 0;
            particle.physics.vy = 0;
        }
    
        particle.xPos += particle.physics.vx * globals.deltaTime;
        particle.yPos += particle.physics.vy * globals.deltaTime;
    }

 }


