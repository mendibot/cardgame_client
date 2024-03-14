import globals from "./globals.js";

export function canvasMousedownHandler(event){

    if(event.which === 1) { // 1 representa el botón izquierdo del ratón
        // Acciones para clic izquierdo
        globals.action.mousePressed = true;
    } else if(event.which === 3) { // 3 representa el botón derecho del ratón
        // Acciones para clic derecho
        // Por ejemplo, puedes añadir lógica específica para clic derecho aquí
        globals.action.mousePressed = true;
    }
}
export function canvasContextmenuHandler(event){
    event.preventDefault(); // Evitar que se muestre el menú contextual del navegador
}
export function canvasMouseupHandler(event){
   
    if(event.which === 1) { // 1 representa el botón izquierdo del ratón
        // Acciones para clic izquierdo
        console.log("PRESSED=I");
        globals.action.mousePressed = false;
    } else if(event.which === 3) { // 3 representa el botón derecho del ratón
        // Acciones para clic derecho
        console.log("PRESSED=D");
        // Por ejemplo, puedes añadir lógica específica para clic derecho aquí
        globals.action.mousePressed = false;
    }
    else{
        globals.action.mousePressed = false;
    }
}

export function canvasMousemoveHandler(event){

    //Find the mouse's X and Y position on the canvas
    globals.mouse.x = event.pageX;
    globals.mouse.y = event.pageY;
}