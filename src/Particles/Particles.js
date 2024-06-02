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
        this.destinationX   = 0;
        this.destinationY   = 0;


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
        const xInit = x + 30;
        const yInit = y + 50;
        const radius = 3;
        const alpha = 1.0;
    
        // Definir el ángulo preferencial para la dirección de la salpicadura
        const preferredAngle = Math.PI / 2; // Dirección preferencial hacia arriba
    
        for (let i = 0; i < numparticles; i++) {
            const velocity = Math.random() * 20 + 30; // Velocidad más realista entre 30 y 50
            const angleVariation = (Math.random() - 0.5) * (Math.PI / 4); // Variación del ángulo de ±45 grados
            const angle = preferredAngle + angleVariation;
    
            // Crear la instancia de Physics con los parámetros necesarios
            const physics = new Physics(
                velocity, // vlimit
                2, // aLimit
                0, // omega
                angle, // angle
                0, // xRotorCenter (no usado aquí)
                0, // yRotorCenter (no usado aquí)
                0, // yRef (no usado aquí)
                0, // jumpforce (no usado aquí)
                0, // ax
                0, // ay (gravedad)
            );
    
            // Asignar las velocidades iniciales basadas en el ángulo calculado
            physics.vx = velocity * Math.cos(angle);
            physics.vy = velocity * Math.sin(angle);
    
            const timeToFade = Math.random() * 1.5 + 2.5; // Tiempo de desvanecimiento entre 0.5 y 2 segundos
    
            // Crear la partícula con las propiedades inicializadas
            const particle = new Particles(
                ParticleType.BLOOD,
                particleState.ON,
                xInit,
                yInit,
                radius,
                alpha,
                physics,
                timeToFade,
                "DarkRed"
            );
    
            // Añadir la partícula al array
            particlesArray.push(particle);
        }
    }
    static initFork(initX, initY, particlesArray,destinationX,destinationY) {
        const xInit = initX + 30;
        const yInit = initY + 50;
        const radius = 3;
        const alpha = 1.0;

            // Crear la partícula con las propiedades inicializadas
            const particle = new Particles(
                ParticleType.FORK,
                particleState.ON,
                xInit,
                yInit,
                radius,
                alpha,
                null, 
                1,
                null
            );
            particle.destinationX = destinationX;
            particle.destinationY = destinationY;
            // Añadir la partícula al array
            particlesArray.push(particle);  
    }
    static initWatermelon(initX, initY, particlesArray,destinationX,destinationY) {
        const xInit = initX + 30;
        const yInit = initY + 50;
        const radius = 3;
        const alpha = 1.0;

            // Crear la partícula con las propiedades inicializadas
            const particle = new Particles(
                ParticleType.WATERMELON,
                particleState.ON,
                xInit,
                yInit,
                radius,
                alpha,
                null, 
                1,
                null
            );
            particle.destinationX = destinationX;
            particle.destinationY = destinationY;
            // Añadir la partícula al array
            particlesArray.push(particle);  
    }

    static initChandelier(initX, initY, particlesArray,destinationX,destinationY) {
        const xInit = initX + 30;
        const yInit = initY + 50;
        const radius = 3;
        const alpha = 1.0;

            // Crear la partícula con las propiedades inicializadas
            const particle = new Particles(
                ParticleType.CHANDELIER,
                particleState.ON,
                xInit,
                yInit,
                radius,
                alpha,
                null, 
                1,
                null
            );
            particle.destinationX = destinationX;
            particle.destinationY = destinationY;
            // Añadir la partícula al array
            particlesArray.push(particle);  
    }
    static initCrossbow(initX, initY, particlesArray,destinationX,destinationY) {
        const xInit = initX + 30;
        const yInit = initY + 50;
        const radius = 3;
        const alpha = 1.0;

            // Crear la partícula con las propiedades inicializadas
            const particle = new Particles(
                ParticleType.CROSSBOW,
                particleState.ON,
                xInit,
                yInit,
                radius,
                alpha,
                null, 
                1,
                null
            );
            particle.destinationX = destinationX;
            particle.destinationY = destinationY;
            // Añadir la partícula al array
            particlesArray.push(particle);  
    }
    static initShield(initX, initY, particlesArray) {
        const xInit = initX + 30;
        const yInit = initY + 50;
        const radius = 3;
        const alpha = 1.0;
        const physics = new Physics(
            20, // vlimit
            2, // aLimit
            0, // omega
            0, // angle
            0, // xRotorCenter (no usado aquí)
            0, // yRotorCenter (no usado aquí)
            0, // yRef (no usado aquí)
            0, // jumpforce (no usado aquí)
            0, // ax
            0, // ay (gravedad)
        );

            // Crear la partícula con las propiedades inicializadas
            const particle = new Particles(
                ParticleType.SHIELD,
                particleState.ON,
                xInit,
                yInit,
                radius,
                alpha,
                physics, 
                1,
                null
            );
            // Añadir la partícula al array
            particlesArray.push(particle);  
    }
    
    update(particlesArray) {
        let particle = this;
        particle.fadeCounter += globals.deltaTime;
        switch (particle.id) {
            case ParticleType.EXPLOSION:
                this.updateExplosion(particle,particlesArray);
                break;
            case ParticleType.BLOOD:
                this.updateBlood(particle,particlesArray);
                break;
            case ParticleType.FORK:
            case ParticleType.WATERMELON:
            case ParticleType.CHANDELIER:
            case ParticleType.CROSSBOW:
                this.updateDistanceAttack(particle,particlesArray);
                break;
            case ParticleType.SHIELD:
                this.updateShield(particle,particlesArray);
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

    updateBlood(particle, particlesArray) {
    
        switch (particle.state) {
            case particleState.ON:
                if (particle.fadeCounter > particle.timeToFade) {
                    particle.fadeCounter = 0;
                    particle.state = particleState.FADE;
                } else {
                    particle.fadeCounter += globals.deltaTime;
                }
                break;
    
            case particleState.FADE:
                particle.alpha -= 0.01; // Hacer que el desvanecimiento sea más gradual
                if (particle.alpha <= 0) {
                    particle.state = particleState.OFF;
                }
                break;
    
            case particleState.OFF:
                const indexSpriteRemove1 = particlesArray.indexOf(particle);
                if (indexSpriteRemove1 !== -1) {
                    particlesArray.splice(indexSpriteRemove1, 1);
                }
                break;
    
            default:
                break;
        }
    
        // Aplicar física
        particle.physics.vx += particle.physics.ax * globals.deltaTime;
        particle.physics.vy += (particle.physics.ay) * globals.deltaTime; // Aplicar gravedad
    
        // Verificar si la velocidad es muy baja para detener la partícula
        const velModule = Math.sqrt(particle.physics.vx ** 2 + particle.physics.vy ** 2);
    
        if (velModule < 1) {
            particle.physics.vx = 0;
            particle.physics.vy = 0;
        }
    
        // Actualizar la posición
        particle.xPos += particle.physics.vx * globals.deltaTime;
        particle.yPos += particle.physics.vy * globals.deltaTime;
    }

    updateDistanceAttack(particle, particlesArray){
        switch (particle.state) {
            case particleState.ON:
                if (particle.fadeCounter > particle.timeToFade) {
                    particle.fadeCounter = 0;
                    particle.state = particleState.FADE;
                } else {
                    particle.fadeCounter += globals.deltaTime;
                }
                console.log("fork on");
                break;
    
            case particleState.FADE:
                // Calcular el vector entre la posición actual y la posición de destino
                const deltaX = this.destinationX - particle.xPos;
                const deltaY = this.destinationY - particle.yPos;
                const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                const speed = 10; 
                const stepX = (deltaX / distance) * speed;
                const stepY = (deltaY / distance) * speed;
                particle.xPos += stepX;
                particle.yPos += stepY;  
                const tolerance = 40; 
                if (Math.abs(particle.xPos - this.destinationX) < tolerance && Math.abs(particle.yPos - this.destinationY) < tolerance){
                    particle.state = particleState.OFF;
                    Particles.initBlood(this.destinationX, this.destinationY, particlesArray);
                }
                break;
    
            case particleState.OFF:
                const indexSpriteRemove1 = particlesArray.indexOf(particle);
                if (indexSpriteRemove1 !== -1) {
                    particlesArray.splice(indexSpriteRemove1, 1);
                    console.log("gork removed");
                }
                break;
    
            default:
                break;
        }
    }
    updateShield(particle, particlesArray) {
    
        switch (particle.state) {
            case particleState.ON:
                if (particle.fadeCounter > particle.timeToFade) {
                    particle.fadeCounter = 0;
                    particle.state = particleState.FADE;
                } else {
                    particle.fadeCounter += globals.deltaTime;
                }
                break;
    
            case particleState.FADE:
                particle.alpha -= 0.01; // Hacer que el desvanecimiento sea más gradual
                if (particle.alpha <= 0) {
                    particle.state = particleState.OFF;
                }
                break;
    
            case particleState.OFF:
                const indexSpriteRemove1 = particlesArray.indexOf(particle);
                if (indexSpriteRemove1 !== -1) {
                    particlesArray.splice(indexSpriteRemove1, 1);
                }
                break;
    
            default:
                break;
        }
        particle.physics.vy -= (particle.physics.ay) * globals.deltaTime; 
        particle.yPos += particle.physics.vy * globals.deltaTime;
    }
    
    
    

 }


