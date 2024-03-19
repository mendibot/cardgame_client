export default class ImputMouse {
    
    constructor()
    {
        this.x                  = -1;
        this.y                  = -1;
        this.leftButtomPressed  = false;
        this.rigthButtomPressed = false;
    }

    calculateMouseCollision()
    {

    }

    calculate()
    {

    }

    canvasMousedownHandler(event)
    {
        if(event.which === 1) { // 1 representa el botón izquierdo del ratón
            // Acciones para clic izquierdo
            this.leftButtomPressed = true;
        } else if(event.which === 3) { // 3 representa el botón derecho del ratón
            // Acciones para clic derecho
            // Por ejemplo, puedes añadir lógica específica para clic derecho aquí
            this.rigthButtomPressed = true;
        }
    }

    canvasMouseupHandler(event)
    {
        
    if(event.which === 1) { // 1 representa el botón izquierdo del ratón
        // Acciones para clic izquierdo
        console.log("PRESSED=I");
        this.leftButtomPressed = false;
    } else if(event.which === 3) { // 3 representa el botón derecho del ratón
        // Acciones para clic derecho
        console.log("PRESSED=D");
        // Por ejemplo, puedes añadir lógica específica para clic derecho aquí
        this.rigthButtomPressed = false;
    }
    }

    canvasMousemoveHandler(event)
    {
         //Find the mouse's X and Y position on the canvas
    this.x = event.pageX;
    this.y = event.pageY;

    console.log(this.x);
    console.log(this.y);
    }
    canvasContextmenuHandler(event){
        event.preventDefault(); // Evitar que se muestre el menú contextual del navegador
    }
}