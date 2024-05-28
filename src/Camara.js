import Timer from "./Time/Timer.js";
import globals from "./globals.js";

export default class Camara {
    constructor(context) {
        this.x = 0;
        this.y = 0;
        this.originalX = 0;
        this.originalY = 0;
        this.shakeDuration = null;
        this.shakeInterval = null;
        this.intensity = 0;
        this.updateShake = this.updateShake.bind(this); // Enlaza el método para que conserve el contexto de `this`
        this.context = context;
    }

    reset() {
        this.x = this.originalX;
        this.y = this.originalY;
        this.applyTransform()
    }

    initShake(intensity, duration) {
        this.shakeDuration = new Timer(duration,0.2);
        this.shakeInterval = new Timer(1, 0.02); 
        this.intensity = intensity;
        console.log("initshake");
    }

    updateShake() {
        if(this.shakeDuration != null){
            console.log("updating shake");
            if (this.shakeDuration.value > 0) {
                // Actualizar el temporizador de intervalo de sacudida
                this.shakeInterval.update();
                if (this.shakeInterval.value <= 0) {
                    console.log("Shaking");
                    // Calcular desplazamiento aleatorio basado en la intensidad
                    var offsetX = (Math.random() - 0.5) * this.intensity * 2;
                    var offsetY = (Math.random() - 0.5) * this.intensity * 2;

                    // Actualizar la posición de la cámara
                    this.x = this.originalX + offsetX;
                    this.y = this.originalY + offsetY;
                    this.shakeInterval.value = 1;
                }

                // Actualizar el temporizador de duración de la sacudida
                this.shakeDuration.update();
                this.applyTransform()
            } else {
                // Resetear la posición de la cámara al terminar la sacudida
                this.reset();
                this.shakeDuration = null;
            }
        }   
    }

    applyTransform() {
        this.context.setTransform(1, 0, 0, 1, -this.x, -this.y);
    }
}
